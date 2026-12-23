(function(r,f){if(typeof module==='object')module.exports=f();else r.STD=f()})(this,function(){
/* GPON ODN classes (ITU-T G.984.2); component maxima (TIA-568.3, outside plant) */
const CLASSES={
 'B+':{loss:[13,28],oltTx:[1.5,5],ontRx:[-27,-8],ontTx:[.5,5],oltRx:[-28,-8]},
 'C+':{loss:[17,32],oltTx:[3,7],ontRx:[-30,-8],ontTx:[.5,5],oltRx:[-32,-12]}};
const LIMITS={km:.5,splice:.3,connector:.75,reach:20};
const inside=(v,[a,b])=>v>=a&&v<=b,num=v=>typeof v==='number'&&Number.isFinite(v);
function evaluate(d){
  const c=CLASSES[d.cls],errors=[],checks=[];
  if(!c)errors.push('فئة غير معروفة');
  for(const[k,n]of[['km','الطول'],['splices','اللحامات'],['connectors','الموصلات'],['splitter','فقد السبليتر'],['margin','هامش الصيانة']])
    if(!num(d[k])||d[k]<0)errors.push(n+': قيمة غير صالحة');
  for(const k of['oltTx','ontRx'])if(!num(d[k])||d[k]<-60||d[k]>20)errors.push((k==='oltTx'?'قدرة OLT':'قراءة ONT')+': قيمة مطلوبة بين −60 و20 dBm');
  const hasUp=d.ontTx!=null||d.oltRx!=null;
  if(hasUp&&!(num(d.ontTx)&&num(d.oltRx)))errors.push('الصاعد: أدخل القيمتين معاً أو اتركهما');
  if(errors.length)return{errors,checks};
  const add=(name,value,ref,ok)=>checks.push({name,value,ref,ok});
  const range=(name,v,r,u)=>add(name,v.toFixed(2)+u,`${r[0]} … ${r[1]}${u}`,inside(v,r));
  const calc=d.km*LIMITS.km+d.splices*LIMITS.splice+d.connectors*LIMITS.connector+d.splitter,loss=d.oltTx-d.ontRx;
  add('الطول',d.km+' km',`≤ ${LIMITS.reach} km`,d.km<=LIMITS.reach);
  range('قدرة إرسال OLT',d.oltTx,c.oltTx,' dBm');
  range('قدرة استقبال ONT',d.ontRx,c.ontRx,' dBm');
  range('فقد ODN الهابط',loss,c.loss,' dB');
  add('الفقد مقابل الحد المحسوب',loss.toFixed(2)+' dB',`≤ ${calc.toFixed(2)} dB`,loss<=calc+1e-9);
  add('هامش الصيانة',(d.ontRx-c.ontRx[0]).toFixed(2)+' dB',`≥ ${d.margin} dB`,d.ontRx-c.ontRx[0]>=d.margin-1e-9);
  if(hasUp){range('قدرة إرسال ONT',d.ontTx,c.ontTx,' dBm');range('قدرة استقبال OLT',d.oltRx,c.oltRx,' dBm');range('فقد ODN الصاعد',d.ontTx-d.oltRx,c.loss,' dB')}
  return{errors,checks,pass:checks.every(x=>x.ok),upstream:hasUp};
}
return{CLASSES,LIMITS,evaluate};
});
