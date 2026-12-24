/* السؤال|الجواب الصحيح|خطأ|خطأ|خطأ|الشرح */
const QZ={
'CCNA 200-301':rows(`كم عدد العناوين الصالحة للأجهزة في /27؟|30|32|62|14|2 أس 5 ناقص 2
ما قيمة AD لبروتوكول OSPF؟|110|90|120|1|EIGRP الداخلي 90 و RIP 120
أي مسار يختاره الراوتر أولاً؟|الأطول تطابقاً للبادئة|الأقل AD دائماً|الأقل Metric دائماً|الأقدم|تقارن AD و Metric بين مسارات البادئة نفسها
أي وضعين لا يكوّنان EtherChannel؟|passive مع passive|active مع active|active مع passive|on مع on|passive لا يبدأ التفاوض
ما فائدة PortFast؟|انتقال منفذ الأجهزة للتمرير فوراً|تشفير المنفذ|تسريع التوجيه|دمج المنافذ|يستخدم مع الأجهزة الطرفية
ماذا يحدث لحركة لا تطابق أي سطر في ACL؟|تمنع|تسمح|ترسل للمعالج|تسجل فقط|يوجد deny ضمني في النهاية
ما العنوان الافتراضي الذي يطلب به العميل DHCP؟|0.0.0.0|127.0.0.1|169.254.0.1|192.168.0.1|لا يملك العميل عنواناً بعد
أي أمر يعرض وصلات Trunk؟|show interfaces trunk|show ip route|show arp|show version|يعرض VLAN المسموحة أيضاً
ماذا تستخدم PAT للتمييز بين الأجهزة؟|أرقام المنافذ|عناوين MAC|أرقام VLAN|قيمة TTL|عنوان عام واحد يخدم عدة أجهزة
أي بروتوكول يوفر دخولاً مشفراً للجهاز؟|SSH|Telnet|TFTP|HTTP|Telnet يرسل النص واضحاً`),
'CCNP ENCOR 350-401':rows(`ما أول معيار لاختيار المسار في BGP على Cisco؟|أعلى Weight|أقصر AS Path|أقل MED|أقل Router ID|Weight محلي على الجهاز
ما شرط Feasibility في EIGRP؟|RD للجار أصغر من FD الحالي|FD للجار أصغر من RD|تساوي المسافتين|أقل عدد قفزات|يضمن خلو المسار البديل من الحلقات
أي LSA ينشئه ABR لنقل البادئات بين المناطق؟|Type 3|Type 1|Type 2|Type 5|Summary LSA
كم بتاً طول VNI في VXLAN؟|24|12|16|32|نحو 16 مليون شبكة
ما بروتوكول مستوى التحكم في SD-Access؟|LISP|STP|RIP|HSRP|و VXLAN لمستوى البيانات
أي مكون في SD-WAN يوزع المسارات عبر OMP؟|vSmart Controller|vBond|WAN Edge فقط|DNS|يعرف اليوم باسم SD-WAN Controller
ما وظيفة CoPP؟|حماية معالج الجهاز|تشفير البيانات|دمج الوصلات|توزيع العناوين|يحد الحركة الموجهة لمستوى التحكم
ما ترميز البيانات الشائع مع RESTCONF؟|JSON أو XML|CSV|INI|PDF|والنماذج مكتوبة بلغة YANG`),
'Network+ N10-009':rows(`ما المنفذ الافتراضي لـ RDP؟|3389|22|443|389|389 خاص بـ LDAP
أي أداة تحدد مكان قطع في كابل ألياف؟|OTDR|TDR|Toner probe|Loopback plug|TDR للنحاس
ماذا يدل العنوان 169.254.x.x؟|فشل الحصول على DHCP|عنوان عام|عنوان Loopback|عنوان Multicast|يسمى APIPA
أي تقنية تدمج SD-WAN مع أمن سحابي؟|SASE|SAN|NAS|PoE|Secure Access Service Edge
أي معيار يمثل Wi-Fi 6؟|802.11ax|802.11ac|802.11n|802.11g|ac هو Wi-Fi 5
ما المقصود بـ RPO؟|أقصى فقدان مقبول للبيانات زمنياً|زمن استعادة الخدمة|متوسط زمن الإصلاح|متوسط الزمن بين الأعطال|زمن الاستعادة هو RTO
أي هجوم يستغل وسم 802.1Q المزدوج؟|VLAN hopping|ARP spoofing|DNS poisoning|Evil twin|غيّر Native VLAN للوقاية
ما معنى Infrastructure as Code؟|إدارة البنية بملفات برمجية|برمجة الكابلات|استئجار الخوادم|تشفير الشيفرة|تسهل التكرار وتتبع التغييرات`),
'CCST Networking 100-150':rows(`كم بتاً طول عنوان IPv6؟|128|32|48|64|IPv4 طوله 32
أي عنوان خاص؟|172.20.1.5|8.8.8.8|172.40.1.5|193.168.1.1|النطاق من 172.16 إلى 172.31
أي جهاز يربط شبكتين مختلفتين؟|Router|Hub|Switch طبقة ثانية|Repeater|يعمل في الطبقة الثالثة
أي أمر في Windows يعرض البوابة الافتراضية؟|ipconfig|ping|nslookup|hostname|و ifconfig أو ip في Linux
ما وظيفة DNS؟|تحويل الأسماء إلى عناوين|توزيع العناوين|تشفير الاتصال|منع الحلقات|DHCP هو من يوزع
ما أحدث معيار أمني هنا للواي فاي؟|WPA3|WEP|WPA|WPA2|يستخدم SAE في الوضع الشخصي`),
'CCIE Enterprise Infrastructure':rows(`ما الذي يمنع الحلقة بين Route Reflector clusters؟|CLUSTER_LIST|AS_PATH|MED|Weight|يرفض المسار إذا وجد معرفه
ما دور RT في MPLS L3VPN؟|التحكم باستيراد وتصدير المسارات|تمييز البادئات المتشابهة|توزيع Labels|تشفير النفق|تمييز البادئات هو دور RD
ما التسمية التي تطلب Penultimate Hop Popping؟|Implicit Null (3)|Explicit Null (0)|Router Alert (1)|16|القفزة قبل الأخيرة تزيل التسمية
ما الذي يسمح بأنفاق مباشرة بين الفروع مع تلخيص المسارات؟|DMVPN Phase 3|DMVPN Phase 1|GRE عادي|Phase 2 مع التلخيص|يعتمد NHRP redirect و shortcut
ما نطاق SSM الافتراضي في IPv4 Multicast؟|232.0.0.0/8|224.0.0.0/24|239.0.0.0/8|233.0.0.0/8|يعمل دون RP
ما فائدة BFD؟|كشف سريع لانقطاع الجوار|توزيع المسارات|ضغط البيانات|توزيع العناوين|يعمل مع OSPF و BGP وغيرهما`)};
const names=Object.keys(QZ),mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const best=(n,v)=>{try{const k='quiz:'+n;if(v!==undefined&&v>(+localStorage.getItem(k)||0))localStorage.setItem(k,v);return localStorage.getItem(k)}catch{return null}};
function menu(){kb.innerHTML='<h2>الاختبارات</h2><p>أسئلة تدريبية أصلية، وليست من الامتحانات الرسمية.</p>'+names.map((n,i)=>`<p><button data-q="${i}"><bdi>${n}</bdi> (${QZ[n].length})</button>${best(n)?` أفضل نتيجة: ${best(n)}%`:''}</p>`).join('')+'<p>CCIE فيه امتحان عملي، وهذه الأسئلة تغطي جانباً نظرياً صغيراً فقط.</p>';
kb.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>run(names[b.dataset.q]))}
function run(n){const list=mix(QZ[n]);let i=0,score=0;
(function show(){if(i==list.length){const p=Math.round(100*score/i);best(n,p);kb.innerHTML=`<h2>النتيجة: ${score} من ${i} (${p}%)</h2><button>العودة للاختبارات</button>`;kb.querySelector('button').onclick=menu;return}
const[q,ok,a,b,c,why]=list[i],opts=mix([ok,a,b,c]);
kb.innerHTML=`<p><bdi>${n}</bdi>: سؤال ${i+1} من ${list.length}</p><h2>${q}</h2>`+opts.map(o=>`<p><button class="o"><bdi>${o}</bdi></button></p>`).join('')+'<p aria-live="polite"></p><button id="nx" hidden>التالي</button>';
const bs=[...kb.querySelectorAll('.o')],nx=kb.querySelector('#nx');
bs.forEach((x,j)=>x.onclick=()=>{const right=opts[j]===ok;if(right)score++;bs.forEach((y,m)=>{y.disabled=true;if(opts[m]===ok)y.style.borderColor='var(--ok)'});x.style.borderWidth='3px';if(!right)x.style.borderColor='var(--r)';nx.previousElementSibling.textContent=(right?'صحيح. ':'غير صحيح. ')+why;nx.hidden=false});
nx.onclick=()=>{i++;show()}})()}
V[5]=menu;
nav.insertAdjacentHTML('beforeend','<button data-t="5" aria-pressed="false">الاختبارات</button>');
