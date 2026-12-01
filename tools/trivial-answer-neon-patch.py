from pathlib import Path
targets=['sarrerak.html','V02_JOKOAK/TRIVIAL_TXOKO_V02.html']
old="function paintAnswers(selectedIndex){const options=document.querySelectorAll('#optionsBox .option-card');const letters=['A','B','C','D'];const correctIndex=letters.indexOf(currentCorrect);options.forEach(opt=>{const i=parseInt(opt.dataset.index);opt.style.opacity='1';if(i===correctIndex){opt.style.background='#1cbf72';opt.style.border='2px solid white'}else if(i===selectedIndex){opt.style.background='#ff4b65';opt.style.border='2px solid white'}else{opt.style.background='#ff4b65';opt.style.opacity='0.55'}});return correctIndex}"
new="function paintAnswers(selectedIndex){const options=document.querySelectorAll('#optionsBox .option-card');const letters=['A','B','C','D'];const correctIndex=letters.indexOf(currentCorrect);options.forEach(opt=>{const i=parseInt(opt.dataset.index),correct=i===correctIndex;opt.style.opacity='1';opt.style.background=correct?'#00dc74':'#ff204e';opt.style.border=correct?'3px solid #aaffd1':'3px solid #ffadc0';opt.style.color='#ffffff';opt.style.fontWeight='900';opt.style.textShadow='0 1px 3px #00121e';opt.style.boxShadow=correct?'0 0 12px #00fa88, inset 0 0 9px #0e9c60':'0 0 11px #ff255b, inset 0 0 8px #b10a33';opt.setAttribute('data-answer-reveal',correct?'correct':'wrong')});return correctIndex}"
old_reset="function resetOptionColors(){document.querySelectorAll('#optionsBox .option-card').forEach(opt=>{opt.style.background='rgba(255,255,255,.08)';opt.style.border='1px solid rgba(255,255,255,.35)';opt.style.opacity='1'})}"
new_reset="function resetOptionColors(){document.querySelectorAll('#optionsBox .option-card').forEach(opt=>{opt.style.background='rgba(255,255,255,.08)';opt.style.border='1px solid rgba(255,255,255,.35)';opt.style.opacity='1';opt.style.color='';opt.style.fontWeight='';opt.style.textShadow='';opt.style.boxShadow='';opt.removeAttribute('data-answer-reveal')})}"
for filename in targets:
 p=Path(filename)
 s=p.read_text(encoding='utf-8')
 assert s.count(old)==1,(filename,'paint',s.count(old))
 assert s.count(old_reset)==1,(filename,'reset',s.count(old_reset))
 s=s.replace(old,new,1).replace(old_reset,new_reset,1)
 p.write_text(s,encoding='utf-8')
 print('PATCHED',filename)
