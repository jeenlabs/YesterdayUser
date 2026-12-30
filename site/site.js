const $=id=>document.getElementById(id)
const steps=[...document.querySelectorAll('.steps button')]
let timer
function display(index){
  const ok=index===0
  steps.forEach((step,i)=>step.setAttribute('aria-pressed',i===index))
  $('record').classList.toggle('ok',ok)
  $('visible').textContent=ok?'2':'0'
  $('badge').textContent=ok?'PASS':'FAIL'
  $('hash').textContent=ok?'build 604a76c':'build 25a9e31'
  $('log').textContent=ok?'2 stored · 2 displayed':(index===2?'Reload · ':'')+'data.forEach is not a function'
  document.querySelectorAll('.ledger b').forEach(el=>el.textContent=ok?'Visible':'Missing')
}
steps.forEach((step,i)=>step.onclick=()=>{clearInterval(timer);display(i)})
$('replay').onclick=()=>{
  clearInterval(timer)
  let i=0
  display(i)
  timer=setInterval(()=>{display(++i);if(i===2)clearInterval(timer)},1500)
}
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText($('commands').textContent);$('copy').textContent='Copied'}
  catch{const range=document.createRange();range.selectNodeContents($('commands'));const selection=getSelection();selection.removeAllRanges();selection.addRange(range);$('copy').textContent='Selected'}
  setTimeout(()=>$('copy').textContent='Copy',2200)
}
