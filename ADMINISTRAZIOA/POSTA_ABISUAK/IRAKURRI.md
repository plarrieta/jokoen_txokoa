# JOKOEN TXOKOA — Posta elektronikoa / Correo y avisos
## Estado
Código preparado, no activado. El correo integrado de Firebase sigue funcionando como antes.
No se han modificado reglas de Firestore, cuentas, plantillas de correo ni juegos.

## 1. Confirmación bilingüe (euskera / inglés)
Página: https://plarrieta.github.io/jokoen_txokoa/posta_egiaztatu.html

Firebase Console > proyecto definizioak > Authentication > Templates / Plantillas > Email address verification.
- Asunto propuesto: JOKOEN TXOKOA · Egiaztatu zure helbide elektronikoa / Verify your email address
- Nombre del remitente, si se permite: JOKOEN TXOKOA
- URL de acción personalizada: https://plarrieta.github.io/jokoen_txokoa/posta_egiaztatu.html
- Antes de cambiar la URL, copiar la configuración anterior para poder restaurarla.
- Si Firebase pide autorizar un dominio, comprobar Authentication > Settings > Authorized domains: plarrieta.github.io. No añadir dominios ajenos.

IMPORTANTE: la URL de acción personalizada puede afectar a otras plantillas del proyecto.
La página preparada admite verifyEmail, resetPassword, recoverEmail y verifyAndChangeEmail.
Primero probar el enlace de verificación con una cuenta de prueba, recuperación de contraseña y,
si corresponde, recuperación/cambio de email. Revisar cualquier otra modalidad de Authentication
que esté habilitada antes de activar la URL global. No cambiar una URL funcional sin posibilidad de revertirla.
El código de un solo uso se valida contra Firebase; no se guarda ni se reenvía.
La confirmación requiere pulsar un botón, para evitar que un escáner de correo consuma el enlace.
Tras confirmar, volver a IRAKASLEEN TXOKOA y pulsar EGOERA EGUNERATU si la sesión sigue abierta.
La verificación del correo NO concede autorización docente.

El cuerpo del correo integrado puede no ser editable. Si se permite, usar esta propuesta:

Ongi etorri Jokoen Txokora!
Zure irakasle-kontua egiaztatzeko, sakatu beheko esteka.
Helbidea egiaztatu ondoren, irakasle-baimena eskatu ahal izango duzu.

Welcome to Jokoen Txokoa!
Please verify your email address using the link below.
You can then request teacher access.

Conservar la variable del enlace que proporciona Firebase (no pegar una URL fija).
Si el cuerpo está bloqueado, mantenerlo y usar asunto y página bilingües.
Para un correo completamente bilingüe será necesario un sistema de envío personalizado
con generación de enlaces por un servidor autorizado; no se ha implementado ese servidor.

## 2. Avisos automáticos de solicitudes y sugerencias
Google Apps Script privado, ejecutado con tu cuenta de Google autorizada en el proyecto definizioak.
No requiere conectar Gmail a ChatGPT, contratar un proveedor SMTP ni desplegar una aplicación web.
La cuenta que ejecuta Apps Script debe tener acceso IAM de lectura a Firestore en definizioak
(por ejemplo Cloud Datastore Viewer si no dispone ya de acceso suficiente). Este rol puede leer
toda la base de datos: mantener el script privado, no conceder permisos a terceros ni compartirlo.
La API Firestore REST usa OAuth de Google/IAM, no las reglas de seguridad para clientes Firebase.
No conceder permisos de escritura al script ni crear claves de cuenta de servicio para este fin.

Pasos:
1. Abrir https://script.google.com/ y crear un proyecto independiente con la cuenta propietaria/autorizada.
2. Copiar Code.gs de esta carpeta al editor.
3. En Configuración del proyecto, mostrar appsscript.json y reemplazar su contenido por el manifiesto de esta carpeta.
4. Si el correo de destino es distinto del de tu cuenta Google, añadir una propiedad de script:
   JT_MAIL_RECIPIENT = tu dirección de correo (no en GitHub).
5. Ejecutar probaMezua y aceptar los permisos solicitados. Confirmar que llega el correo de prueba.
6. Ejecutar instalatuAbisuak. Comprueba las dos consultas y crea un disparador cada 5 minutos.
7. Crear una solicitud y una sugerencia de prueba DESPUÉS de instalar (la segunda requiere activar
   previamente las reglas de sugerencias). Comprobar llegada y abrir los enlaces de administración.
8. Para detener avisos, ejecutar geldituAbisuak. Reinstalar conserva los cursores anteriores.
   No borrar JT_MAIL_STATE_V1 sin decidir antes qué hacer con el historial.

Funcionamiento:
- Lee únicamente fecha de creación e identificador técnico de documentos nuevos de jt_teacher_requests y jt_teacher_suggestions.
- El primer arranque no envía avisos del historial anterior; se puede revisar en la administración.
- Un correo por tipo y comprobación (hasta 50 documentos por tipo); si coinciden varias novedades se agrupan.
- El cursor incluye fecha e ID para no perder registros con igual fecha, se guarda después del envío.
- Un bloqueo evita ejecuciones simultáneas; un corte entre envío y guardado podría repetir un aviso.
- No se incluyen nombres, correos, texto de sugerencias ni datos de alumnos. Enlaces solo a administración.
- Si una colección falla, se intenta la otra. Los errores aparecen en Ejecuciones de Apps Script.
- 288 comprobaciones/día; dos consultas por comprobación. Revisar cuotas de Apps Script y Firestore
  con el resto de usos del proyecto. Los disparadores no garantizan ejecución puntual.
- El proyecto sigue sin exigir servicios de pago, sujeto a cuotas y plan actuales.
- No hay disparador activado hasta que el propietario lo instale y autorice.

Referencias:
https://firebase.google.com/docs/auth/custom-email-handler
https://firebase.google.com/docs/firestore/use-rest-api
https://firebase.google.com/docs/firestore/security/iam
https://developers.google.com/apps-script/guides/triggers/installable
https://developers.google.com/apps-script/guides/services/quotas
