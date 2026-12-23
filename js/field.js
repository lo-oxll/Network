(()=>{
const $=id=>document.getElementById(id),KEY='ftth-field-v1',f=$('f'),TEXT=['site','tech','cls'];
let rows=[],canSave=true,armed=false;
try{const x=JSON.parse(localStorage.getItem(KEY)||'[]');if(!Array.isArray(x))throw 0;rows=x}catch{canSave=false}
const el=(t,text,cls)=>{const e=document.createElement(t);e.textContent=text;if(cls)e.className=cls;return e};
const save=()=>{if(!canSave)return false;try{localStorage.setItem(KEY,JSON.stringify(rows));return true}catch{return false}};
function history(){
  $('hist').replaceChildren(...(canSave?[]:[el('p','تعذّرت قراءة السجل، لذلك لن يُحفظ شيء فوقه.','fail')]),
    ...[...rows].reverse().map(r=>el('div',`${r.date} · ${r.site} · ${r.cls} · ${r.result}`,'li '+(r.result==='ناجح'?'ok':'fail'))));
  $('csv').disabled=$('wipe').disabled=!rows.length;
}
f.onsubmit=e=>{
  e.preventDefault();const d={};
  for(const[k,v]of new FormData(f))d[k]=TEXT.includes(k)?v.trim():v===''?(k==='ontTx'||k==='oltRx'?null:NaN):Number(v);
  const r=STD.evaluate(d),out=$('out');$('print').hidden=!!r.errors.length;
  if(r.errors.length||!d.site||!d.tech)return out.replaceChildren(...(r.errors.length?r.errors:['أدخل اسم الموقع والفني']).map(x=>el('p',x,'fail')));
  const result=r.pass?'ناجح':'راسب',date=new Date().toLocaleString('en-GB'),t=document.createElement('table');
  r.checks.forEach(c=>{const tr=t.insertRow();[c.name,c.ref,(c.ok?'✔ ':'✘ ')+c.value].forEach((x,i)=>tr.insertCell().textContent=x);tr.cells[2].className=c.ok?'ok':'fail'});
  out.replaceChildren(el('h2',result+(r.upstream?'':' (الهابط فقط)'),r.pass?'ok':'fail'),el('p',`${d.site} · ${d.tech} · ${d.cls} · ${date}`),t);
  rows.push({date,...d,direction:r.upstream?'هابط وصاعد':'هابط',result});rows=rows.slice(-200);
  if(!save())out.append(el('p','لم تُحفظ النتيجة في السجل.','warnc'));
  history();
};
const cell=v=>{let s=v==null?'':String(v);if(typeof v==='string'&&/^[=+\-@\t\r]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'};
$('csv').onclick=()=>{
  const k=['date','site','tech','cls','km','splices','connectors','splitter','margin','oltTx','ontRx','ontTx','oltRx','direction','result'];
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+[k,...rows.map(r=>k.map(x=>r[x]))].map(r=>r.map(cell).join(',')).join('\r\n')],{type:'text/csv'}));
  a.download='ftth-acceptance.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
};
$('wipe').onclick=()=>{if(!armed){armed=true;$('wipe').textContent='اضغط ثانية لتأكيد المسح';return}armed=false;rows=[];save();$('wipe').textContent='مسح السجل';history()};
$('print').onclick=()=>window.print();
history();
})();
