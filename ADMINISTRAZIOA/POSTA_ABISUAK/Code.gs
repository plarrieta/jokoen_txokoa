// JOKOEN TXOKOA — Administratzailearen posta-abisuak / Avisos al administrador.
// Instalar como proyecto privado de Apps Script. No desplegar como aplicación web.
// No necesita contraseña de Firebase ni claves de cuenta de servicio.
const JT_PROJECT = 'definizioak';
const JT_ADMIN_URL = 'https://plarrieta.github.io/jokoen_txokoa/irakasleen_txokoa.html';
const JT_TYPES = [
 {id:'jt_teacher_requests',title:'BAIMEN ESKAERA BERRIA / Nueva solicitud',section:'admin'},
 {id:'jt_teacher_suggestions',title:'IRADOKIZUN BERRIA / Nueva sugerencia',section:'suggestAdmin'}
];
const JT_STATE = 'JT_MAIL_STATE_V1';
const JT_TO = 'JT_MAIL_RECIPIENT';
const JT_LIMIT = 50;
function jtStore(){return PropertiesService.getScriptProperties()}
function jtRecipient(){
 const email=String(jtStore().getProperty(JT_TO)||Session.getEffectiveUser().getEmail()||'').trim();
 if(!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email))throw new Error('Configura JT_MAIL_RECIPIENT en Propiedades del script.');
 return email;
}
function jtQuery(type,cursor){
 if(!JT_TYPES.some(t=>t.id===type))throw new Error('Colección no permitida.');
 const sq={
  select:{fields:[{fieldPath:'createdAt'}]},
  from:[{collectionId:type}],
  orderBy:[{field:{fieldPath:'createdAt'},direction:'ASCENDING'},{field:{fieldPath:'__name__'},direction:'ASCENDING'}],
  startAt:{values:[{timestampValue:cursor.time}],before:!cursor.name},
  limit:JT_LIMIT
 };
 if(cursor.name)sq.startAt.values.push({referenceValue:cursor.name});
 const url='https://firestore.googleapis.com/v1/projects/'+JT_PROJECT+'/databases/(default)/documents:runQuery';
 const res=UrlFetchApp.fetch(url,{method:'post',contentType:'application/json',headers:{Authorization:'Bearer '+ScriptApp.getOAuthToken()},payload:JSON.stringify({structuredQuery:sq}),muteHttpExceptions:true});
 if(res.getResponseCode()!==200)throw new Error('Firestore '+type+': HTTP '+res.getResponseCode()+'. Comprueba los permisos IAM y la API.');
 const parsed=JSON.parse(res.getContentText());if(!Array.isArray(parsed)||parsed.some(x=>x.error))throw new Error('Respuesta inesperada de Firestore.');
 return parsed.filter(x=>x.document).map(x=>{
  const d=x.document,t=d.fields?.createdAt?.timestampValue;
  if(!t||!d.name)throw new Error('Documento sin fecha o identificador.');
  return {time:t,name:d.name};
 });
}
function jtLocked(fn){const lock=LockService.getScriptLock();if(!lock.tryLock(1000))return;try{return fn()}finally{lock.releaseLock()}}
function jtReadState(){const raw=jtStore().getProperty(JT_STATE);if(!raw)throw new Error('Ejecuta instalatuAbisuak primero.');const s=JSON.parse(raw);for(const t of JT_TYPES){if(!s[t.id]?.time)throw new Error('Estado inválido. No se reinicia automáticamente.')}return s}
function jtSaveState(s){jtStore().setProperty(JT_STATE,JSON.stringify(s))}
function jtSend(to,subject,body){if(MailApp.getRemainingDailyQuota()<1)throw new Error('Cuota diaria de correo agotada. Los avisos se conservan para el próximo intento.');MailApp.sendEmail({to,subject,body,name:'JOKOEN TXOKOA'})}
function instalatuAbisuak(){
 return jtLocked(()=>{
  const to=jtRecipient(),store=jtStore();
  // En la primera instalación, avisos únicamente desde este momento.
  // Al reinstalar, se conservan los cursores para no reenviar el historial.
  const raw=store.getProperty(JT_STATE),now=new Date().toISOString();
  const state=raw?jtReadState():Object.fromEntries(JT_TYPES.map(t=>[t.id,{time:now,name:''}]));
  // Comprueba las dos lecturas ANTES de crear el disparador.
  for(const t of JT_TYPES)jtQuery(t.id,state[t.id]);
  if(!raw)jtSaveState(state);
  const old=ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==='egiaztatuAbisuak');
  const next=ScriptApp.newTrigger('egiaztatuAbisuak').timeBased().everyMinutes(5).create();
  for(const t of old)if(t.getUniqueId()!==next.getUniqueId())ScriptApp.deleteTrigger(t);
  console.log('Avisos configurados para '+to+'; comprobación cada 5 minutos.');
 });
}
function egiaztatuAbisuak(){
 return jtLocked(()=>{
  const to=jtRecipient(),state=jtReadState(),errors=[];
  for(const type of JT_TYPES){
   try{
    const rows=jtQuery(type.id,state[type.id]);if(!rows.length)continue;
    const n=rows.length;
    const subject='JOKOEN TXOKOA · '+type.title+(n>1?' ('+n+')':'');
    const body=type.id==='jt_teacher_requests'
     ? n+' baimen-eskaera berri jaso dira. / Se han recibido '+n+' solicitudes nuevas.'
     : n+' iradokizun berri jaso dira. / Se han recibido '+n+' sugerencias nuevas.';
    jtSend(to,subject,body+'\n\nAdministrazioan berrikusi / Revisar en administración:\n'+JT_ADMIN_URL+'#'+type.section+'\n\nEz da irakasleen edo ikasleen datu pertsonalik bidaltzen. / El aviso no incluye datos personales de profesores ni alumnos.');
    // Avanzar solo después de que MailApp acepte el envío.
    // Si hay un corte entre envío y guardado, se puede repetir un aviso.
    state[type.id]=rows[rows.length-1];jtSaveState(state);
   }catch(e){errors.push(type.id+': '+String(e.message||e))}
  }
  if(errors.length)throw new Error(errors.join(' | '));
 });
}
function probaMezua(){jtSend(jtRecipient(),'JOKOEN TXOKOA · PROBA / Prueba','Posta-abisuaren proba. / Prueba del sistema de avisos.\n\n'+JT_ADMIN_URL)}
function geldituAbisuak(){for(const t of ScriptApp.getProjectTriggers())if(t.getHandlerFunction()==='egiaztatuAbisuak')ScriptApp.deleteTrigger(t);console.log('Avisos detenidos; se conserva el historial de cursores.')}
