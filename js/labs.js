const tab=(i,t,fn)=>{V[i]=fn;nav.insertAdjacentHTML('beforeend',`<button data-t="${i}" aria-pressed="false">${t}</button>`)};
const $=s=>kb.querySelector(s),load=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch{return[]}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};

/* طرفية */
const stp=(r)=>'VLAN0010\n'+r;
const sw=n=>({'show vlan brief':`10 USERS      ${n==1?'Fa0/1':''}\n20 ACCOUNTING ${n==1?'Fa0/2':''}\n30 SERVERS    ${n==2?'Fa0/1':''}\n99 MGMT`,'show interfaces trunk':'Gi0/1  trunking  10,20,30,99\nGi0/2  trunking  10,20,30,99','show spanning-tree':stp('Gi0/1 Root FWD\nGi0/2 Altn BLK')});
const ml=n=>({'show standby brief':[10,20,30,99].map(v=>`Vl${v} grp ${v} pri ${n==1?110:100} ${n==1?'Active':'Standby'} VIP 192.168.${v}.1`).join('\n'),'show etherchannel summary':'Po1(SU) LACP  Gi1/0/23(P) Gi1/0/24(P)','show ip route':`O*E2 0.0.0.0/0 [110/1] via 10.0.0.${n==1?1:5}\nC 192.168.10.0/24 Vlan10\nC 192.168.20.0/24 Vlan20\nC 192.168.30.0/24 Vlan30`,'show ip ospf neighbor':`1.1.1.1 FULL/ -  Gi1/0/1\n${n==1?'3.3.3.3 FULL/DR':'2.2.2.2 FULL/BDR'}  Vlan99`,'show spanning-tree':stp(n==1?'This bridge is the root\nPo1, Gi1/0/2, Gi1/0/3 Desg FWD':'Po1 Root FWD\nGi1/0/2, Gi1/0/3 Desg FWD')});
const OUT={r1:{'show ip route':'S* 0.0.0.0/0 via 203.0.113.1\nC 10.0.0.0/30 G0/1\nC 10.0.0.4/30 G0/2\nC 203.0.113.0/30 G0/0\nO 192.168.10.0/24 [110/2] via 10.0.0.2, 10.0.0.6','show ip ospf neighbor':'2.2.2.2 FULL/ -  G0/1\n3.3.3.3 FULL/ -  G0/2','show ip interface brief':'G0/0 203.0.113.2 up up\nG0/1 10.0.0.1 up up\nG0/2 10.0.0.5 up up'},m1:ml(1),m2:ml(2),a1:sw(1),a2:sw(2)};
tab(8,'الطرفية',()=>{kb.innerHTML=`<h2>طرفية IOS (محاكاة)</h2><p>أوامر show لشبكة سليمة. اكتب ? لعرض المتاح، ويقبل الاختصارات مثل sh ip ro.</p><select>${Object.keys(OUT).map(k=>`<option value="${k}">${N[k][0]}</option>`).join('')}</select><pre style="max-height:300px"></pre><input dir="ltr" placeholder="show ..." aria-label="أمر">`;
const s=$('select'),o=$('pre'),i=$('input');i.onkeydown=e=>{if(e.key!='Enter'||!i.value.trim())return;const t={...OUT[s.value],'show running-config':D[s.value][3]},w=i.value.trim().toLowerCase().split(/\s+/);
const hit=Object.keys(t).filter(c=>{const p=c.split(' ');return p.length==w.length&&w.every((x,j)=>p[j].startsWith(x))});
o.textContent+=`${N[s.value][0]}# ${i.value}\n${w[0]=='?'?Object.keys(t).join('\n'):hit.length==1?t[hit[0]]:'% Invalid or ambiguous command'}\n`;o.scrollTop=1e6;i.value=''}});

/* تذاكر الأعطال: العنوان، الأوامر، الأسباب (الأول صحيح)، الحل */
const T=[['لا يأخذ PC1 عنواناً (169.254.x.x)',{'ASW1: show vlan brief':'10 USERS Fa0/1','ASW2: show ip dhcp snooping':'Trusted: Gi0/1, Gi0/2\nFa0/1 (server): untrusted'},['منفذ الخادم غير موثوق','PC1 في VLAN خطأ','كابل الخادم مقطوع'],'أضف ip dhcp snooping trust على f0/1 في ASW2'],
['PC2 لا يصل إلى الخادم',{'PC2: ipconfig':'169.254.7.9','ASW1: show vlan brief':'1 default Fa0/2\n10 USERS Fa0/1\n20 ACCOUNTING'},['المنفذ في VLAN 1','ACL تمنعه','الخادم متوقف'],'switchport access vlan 20 على f0/2'],
['لا أحد يصل إلى الخادم',{'ASW2: show interfaces trunk':'Gi0/1 allowed 10,20,99\nGi0/2 allowed 10,20,99','ASW2: show vlan brief':'30 SERVERS Fa0/1'},['VLAN 30 غير مسموحة على الـ Trunk','منفذ الخادم خطأ','مشكلة DNS'],'switchport trunk allowed vlan add 30'],
['لا إنترنت والشبكة الداخلية سليمة',{'R1: show ip route':'S* 0.0.0.0/0 via 203.0.113.1','R1: show ip nat translations':'(فارغ)','R1: show ip nat statistics':'Outside: G0/0\nInside: (none)'},['لم تحدد ip nat inside','المسار الافتراضي مفقود','OSPF متوقف'],'ip nat inside على G0/1 و G0/2'],
['R1 لا يكوّن جواراً مع MLS2',{'R1: show ip ospf neighbor':'2.2.2.2 FULL/ -  G0/1','R1: show ip ospf interface g0/2':'Area 0, Hello 30, Dead 120','MLS2: show ip ospf interface g1/0/1':'Area 0, Hello 10, Dead 40'},['اختلاف مؤقتات Hello/Dead','اختلاف Area','المنفذ مغلق'],'no ip ospf hello-interval على G0/2 في R1'],
['انقطع PC1 بعد توصيل جهاز جديد',{'ASW1: show interfaces status':'Fa0/1 err-disabled','ASW1: show port-security interface f0/1':'Secure-shutdown\nViolation count: 1'},['مخالفة Port Security','حلقة STP','انتهاء عقد DHCP'],'افصل الجهاز الدخيل ثم shutdown و no shutdown']];
tab(9,'تذاكر الأعطال',function list(){kb.innerHTML='<h2>تذاكر الأعطال</h2><p>كل أمر تفتحه ينقص 10 نقاط، وكل تشخيص خاطئ 30.</p>'+T.map((t,i)=>`<p><button data-i="${i}">#${i+1} ${t[0]}</button></p>`).join('');
kb.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const[t,cmds,opts,fix]=T[b.dataset.i];let sc=100;const seen=new Set(),o3=mix(opts);
kb.innerHTML=`<h2>${t}</h2>`+Object.keys(cmds).map(c=>`<button class="c" dir="ltr">${c}</button>`).join('')+'<pre></pre><p>السبب:</p>'+o3.map(o=>`<button class="a">${o}</button>`).join('')+'<p aria-live="polite" id="r"></p><button id="bk">كل التذاكر</button>';
kb.querySelectorAll('.c').forEach(x=>x.onclick=()=>{const c=x.textContent;if(!seen.has(c)){seen.add(c);sc-=10}$('pre').textContent=c+'\n'+cmds[c]});
kb.querySelectorAll('.a').forEach(x=>x.onclick=()=>{if(x.textContent==opts[0]){$('#r').textContent=`صحيح. الحل: ${fix}. نتيجتك ${Math.max(0,sc)}`;kb.querySelectorAll('.a').forEach(y=>y.disabled=true)}else{sc-=30;x.disabled=true;$('#r').textContent='ليس هذا السبب، افحص أكثر.'}});$('#bk').onclick=list})});

/* ابنِ شبكتك */
const KIND={ISP:'isp',Router:'r',Core:'c',Access:'a',PC:'h',Server:'h'};
function check(n,l){const nb=i=>l.filter(e=>e.includes(i)).map(e=>n[e[0]==i?e[1]:e[0]].k),er=[];
for(const k of ['isp','r','c','a','h'])if(!n.some(x=>x.k==k))er.push('ينقص: '+Object.keys(KIND).find(t=>KIND[t]==k));
n.forEach((x,i)=>{const a=nb(i);if(x.k=='h'&&(a.length!=1||a[0]!='a'))er.push(x.n+': يوصل بوصلة واحدة إلى Access');if(x.k=='a'&&a.filter(k=>k=='c').length<2)er.push(x.n+': يحتاج وصلتين إلى Core للتكرار');if(x.k=='c'&&!a.includes('r'))er.push(x.n+': غير موصول بالراوتر');if(x.k=='r'&&!a.includes('isp'))er.push(x.n+': غير موصول بـ ISP');if(x.k=='isp'&&a.some(k=>k!='r'))er.push('ISP يوصل بالراوتر فقط')});return er}
let BN=[],BL=[];
tab(10,'ابنِ شبكتك',()=>{kb.innerHTML='<h2>ابنِ شبكتك</h2><p>أضف الأجهزة واسحبها. اضغط جهازاً ثم آخر لوصلهما أو لفصلهما.</p>'+Object.keys(KIND).map(t=>`<button data-add="${t}">+ ${t}</button>`).join('')+'<svg viewBox="0 0 360 400" style="touch-action:none;border:1px solid var(--l)"></svg><button id="ck">تحقق</button><button id="cl">مسح</button><p id="r" aria-live="polite"></p>';
const s=$('svg');let sel=null,drag=null,moved=false;
const draw=()=>s.innerHTML=BL.map(([a,b])=>`<line class="ln" x1="${BN[a].x}" y1="${BN[a].y}" x2="${BN[b].x}" y2="${BN[b].y}"/>`).join('')+BN.map((n,i)=>`<g class="n ${sel==i?'sel':''}" data-i="${i}"><rect x="${n.x-34}" y="${n.y-16}" width="68" height="32" rx="5"/><text x="${n.x}" y="${n.y+4}">${n.n}</text></g>`).join('');
kb.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{if(BN.length>=20)return;const t=b.dataset.add,i=BN.length;BN.push({k:KIND[t],n:t+(BN.filter(x=>x.n.startsWith(t)).length+1),x:45+(i%4)*90,y:35+Math.floor(i/4)*70});draw()});
s.onpointerdown=e=>{const g=e.target.closest('[data-i]');if(g){drag=+g.dataset.i;moved=false;s.setPointerCapture(e.pointerId)}};
s.onpointermove=e=>{if(drag===null)return;const r=s.getBoundingClientRect(),x=(e.clientX-r.left)*360/r.width,y=(e.clientY-r.top)*400/r.height;if(Math.hypot(x-BN[drag].x,y-BN[drag].y)>6)moved=true;if(moved){BN[drag].x=Math.max(34,Math.min(326,x));BN[drag].y=Math.max(16,Math.min(384,y));draw()}};
s.onpointerup=()=>{if(drag===null)return;if(!moved){if(sel===null)sel=drag;else{if(sel!=drag){const j=BL.findIndex(e=>e.includes(sel)&&e.includes(drag));j<0?BL.push([sel,drag]):BL.splice(j,1)}sel=null}draw()}drag=null};
$('#ck').onclick=()=>$('#r').textContent=check(BN,BL).join(' • ')||'✅ تصميم من طبقتين صحيح';$('#cl').onclick=()=>{BN=[];BL=[];sel=null;draw();$('#r').textContent=''};draw()});

/* مراجعة الأخطاء */
let wrong=new Set(load('wrong'));
kb.addEventListener('click',e=>{const b=e.target.closest('.o');if(!b)return;const q=$('h2').textContent;$('#nx').previousElementSibling.textContent.startsWith('صحيح')?wrong.delete(q):wrong.add(q);save('wrong',[...wrong])});
const base=V[5];menu=V[5]=()=>{delete QZ['مراجعة أخطائي'];base();const seen=new Set(),list=Object.values(QZ).flat().filter(r=>wrong.has(r[0])&&!seen.has(r[0])&&seen.add(r[0]));
if(list.length){QZ['مراجعة أخطائي']=list;kb.insertAdjacentHTML('beforeend',`<button id="rv">مراجعة أخطائي (${list.length})</button>`);$('#rv').onclick=()=>run('مراجعة أخطائي')}};

/* تمارين Subnetting */
tab(11,'تمارين Subnet',()=>{let right=0,all=0,ans,t0;kb.innerHTML='<h2>تمارين Subnetting</h2><pre id="q"></pre><p>Network <input dir="ltr"></p><p>Broadcast <input dir="ltr"></p><p>Usable hosts <input dir="ltr" inputmode="numeric"></p><button id="ok">تحقق</button><button id="nw">سؤال جديد</button><p id="r" aria-live="polite"></p>';
const ins=[...kb.querySelectorAll('input')],r=n=>Math.floor(Math.random()*n);
const next=()=>{const q=`10.${r(256)}.${r(256)}.${r(256)}/${16+r(15)}`,v=calc(q).split('\n').map(l=>l.split(/:\s+/)[1]);ans=[v[1],v[2],v[4]];$('#q').textContent=q;ins.forEach(i=>i.value='');$('#r').textContent='';t0=Date.now();$('#ok').disabled=false};
$('#ok').onclick=()=>{const ok=ins.every((i,j)=>i.value.trim()==ans[j]);all++;if(ok)right++;$('#ok').disabled=true;$('#r').textContent=`${ok?'صحيح':'خطأ. الجواب: '+ans.join(' | ')} — ${Math.round((Date.now()-t0)/1000)} ثانية — ${right}/${all}`};$('#nw').onclick=next;next()});

/* OTDR */
const f0=V[6];V[6]=()=>{f0();kb.insertAdjacentHTML('beforeend','<hr><h2>محاكاة OTDR</h2><p>ليف مبسط دون مقسمات، طوله 10km وفيه عطل واحد. حدد موقعه من المنحنى.</p><svg viewBox="0 0 360 180"></svg><p>المسافة (km) <input id="od" type="number" step="0.1"></p><button id="oc">تحقق</button><button id="on">عطل جديد</button><p id="or" aria-live="polite"></p>');
let at,br;const X=k=>20+k*32,make=()=>{at=(10+Math.floor(Math.random()*81))/10;br=Math.random()<.5;const y=k=>30+k*5,end=br?`${X(at)},${y(at)-25} ${X(at)+3},165 340,168`:`${X(at)},${y(at)} ${X(at)},${y(at)+30} 340,${y(10)+30}`;
$('svg').innerHTML=`<polyline fill="none" stroke="var(--a)" stroke-width="2" points="20,8 24,30 ${end}"/>`+[0,2,4,6,8,10].map(k=>`<text x="${X(k)}" y="178">${k}</text>`).join('');$('#or').textContent=''};
$('#oc').onclick=()=>$('#or').textContent=Math.abs(+$('#od').value-at)<=.3?`✅ ${br?'قطع (قمة انعكاس ثم ضجيج)':'انثناء (هبوط مفاجئ دون قطع)'} عند ${at}km`:'غير دقيق. ابحث عن أول تغير مفاجئ في الميل.';$('#on').onclick=make;make()};

if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
