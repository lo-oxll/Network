I.push(['IPv4 و Subnetting',`العنوان 32 بتاً في 4 خانات\nعدد الأجهزة = 2^(بتات الجهاز) - 2\nمثال /26: قفزة 64، الشبكات 0,64,128,192`],
['TCP و UDP',`TCP: مصافحة SYN ثم SYN-ACK ثم ACK، وإعادة إرسال المفقود\nUDP: بلا جلسة، مناسب للصوت والفيديو`],
['كيف يعمل السويتش',`يتعلم MAC المصدر مع المنفذ\nيمرر للوجهة المعروفة، ويغرق المجهولة والـ Broadcast داخل VLAN`],
['كيف يعمل الراوتر',`يختار أطول بادئة مطابقة\nيغير عناوين MAC في كل قفزة ويبقي IP (دون NAT)\nيقلل TTL بمقدار 1`],
['EIGRP و BGP',`EIGRP: خوارزمية DUAL، مسار Successor وبديل Feasible Successor\nBGP: يربط الأنظمة المستقلة على TCP 179، eBGP بينها و iBGP داخلها`],
['VPN و QoS',`Site-to-site بين الفروع، و Remote access للمستخدم\nIPsec: تشفير وسلامة ومصادقة\nQoS: تصنيف، وسم DSCP، طوابير، Policing و Shaping\nالصوت يوسم عادة EF (46)`],
['اللاسلكي',`SSID اسم الشبكة، BSSID عنوان نقطة الوصول\nCSMA/CA لتجنب التصادم\nWLC يدير نقاط الوصول عبر CAPWAP`],
['أمن الشبكات',`CIA: السرية والسلامة والتوافر\nهجمات: Phishing, DoS, Spoofing, Man-in-the-middle\nدفاعات: Firewall, ACL, MFA, DHCP Snooping, DAI`],
['الأتمتة',`REST: GET قراءة، POST إنشاء، PUT/PATCH تعديل، DELETE حذف\nأدوات: Ansible, Terraform\nصيغ: JSON, YAML, XML`],
['FTTH و GPON',`OLT في المقسم، ثم ألياف ومقسمات خاملة، ثم ONT عند المشترك\nالتنزيل 2.488Gbps على 1490nm، والرفع 1.244Gbps على 1310nm\nالقدرة المستقبلة = قدرة الإرسال - مجموع الفقد`]);
const old=QZ['CCNA 200-301'];delete QZ['CCNA 200-301'];
const D11={'أساسيات الشبكة (20%)':[old[0],...rows(`أي طوبولوجيا شائعة للمباني الصغيرة؟|Two-tier (Collapsed core)|Ring فقط|Bus|Full mesh لكل الأجهزة|تدمج القلب مع التوزيع
أي عنوان IPv6 من نوع Link-local؟|FE80::1|2001:db8::1|FF02::1|FD00::1|يبدأ من FE80::/10
ما ناقل الألياف المناسب للمسافات الطويلة؟|Single-mode|Multi-mode|Cat6|Coaxial|قلبه أضيق وتشتته أقل`)],
'الوصول للشبكة (20%)':[old[3],old[4],old[7],...rows(`ما وظيفة Native VLAN على 802.1Q؟|حمل الإطارات غير الموسومة|تشفير الإطارات|إدارة STP فقط|منع الحلقات|يجب تطابقها على طرفي الوصلة`)],
'اتصال IP (25%)':[old[1],old[2],...rows(`ما هو Floating static route؟|مسار ثابت بـ AD أعلى كاحتياط|مسار يتغير عشوائياً|مسار من OSPF|مسار بلا Next hop|يظهر عند سقوط المسار الأساسي
على شبكة Ethernet، من يصبح DR في OSPF عند أول انتخاب؟|أعلى Priority ثم أعلى Router ID|أقل Router ID|أقل MAC|أسرع جهاز|Priority صفر لا يشارك
ما وظيفة HSRP؟|توفير بوابة افتراضية احتياطية|توزيع العناوين|منع حلقات الطبقة الثانية|ترجمة العناوين|يتشارك جهازان عنواناً افتراضياً`)],
'خدمات IP (10%)':[old[6],old[8]],
'أساسيات الأمن (15%)':[old[5],old[9],...rows(`ما الذي يعتمد عليه Dynamic ARP Inspection عادة؟|جدول DHCP Snooping|جدول التوجيه|STP|NTP|يقارن ARP بربط IP مع MAC`)],
'الأتمتة والبرمجة (10%)':rows(`أي طلب HTTP يستخدم لقراءة البيانات؟|GET|POST|DELETE|PUT|القراءة لا تغير المورد
ما الميزة الأساسية للمتحكم في SDN؟|إدارة مركزية لمستوى التحكم|استبدال الكابلات|إلغاء عناوين IP|زيادة سرعة المنافذ|يتصل بالأجهزة عبر Southbound API`)};
const rest={...QZ};for(const k in QZ)delete QZ[k];
QZ['CCNA شامل']=Object.values(D11).flat();
for(const k in D11)QZ['CCNA: '+k]=D11[k];
Object.assign(QZ,rest);names.splice(0,names.length,...Object.keys(QZ));

const SP={'بدون':0,'1:2':3.5,'1:4':7.2,'1:8':10.5,'1:16':13.8,'1:32':17.1,'1:64':20.5};
function ftth(){const sel=(id,v)=>`<select id="${id}">${Object.keys(SP).map(k=>`<option ${k==v?'selected':''}>${k}</option>`).join('')}</select>`,num=(id,l,v)=>`<p>${l} <input id="${id}" type="number" step="any" min="0" value="${v}"></p>`;
kb.innerHTML='<h2>محاكاة FTTH (GPON Class B+)</h2><p>الاتجاه <select id="dir"><option value="d">تنزيل 1490nm</option><option value="u">رفع 1310nm</option></select></p>'+num('km','طول الليف (km)',5)+`<p>المقسم الأول ${sel('s1','1:4')} المقسم الثاني ${sel('s2','1:8')}</p>`+num('co','عدد الكونكترات (0.5dB)',4)+num('sp','عدد اللحامات (0.1dB)',6)+'<p>العطل <select id="ft"><option value="0">لا يوجد</option><option value="3">انثناء حاد (+3dB)</option><option value="2">كونكتر متسخ (+2dB)</option><option value="x">قطع الليف</option></select></p><pre></pre><p>القيم تقديرية للتعليم؛ قِس بجهاز Power Meter واتبع مواصفات أجهزتك.</p>';
const g=i=>kb.querySelector('#'+i),out=kb.querySelector('pre');
const run=()=>{const up=g('dir').value=='u',tx=up?2:3,min=up?-28:-27,n=i=>Math.max(0,+g(i).value||0);
if(g('ft').value=='x'){out.textContent='لا توجد إشارة (LOS). حدد موقع القطع بـ OTDR.';return}
const st=[['كونكترات',n('co')*.5],['المقسم الأول',SP[g('s1').value]],['الألياف',n('km')*(up?.35:.25)],['المقسم الثاني',SP[g('s2').value]],['اللحامات',n('sp')*.1],['العطل',+g('ft').value]];
let p=tx,loss=0,t=`إرسال ${up?'ONT':'OLT'}: ${tx} dBm\n`;for(const[l,v]of st){p-=v;loss+=v;t+=`${l}: -${v.toFixed(2)} dB  ← ${p.toFixed(2)} dBm\n`}
out.textContent=t+`\nالفقد الكلي: ${loss.toFixed(2)} dB\nالمستقبلة عند ${up?'OLT':'ONT'}: ${p.toFixed(2)} dBm\nالهامش: ${(p-min).toFixed(2)} dB\n`+(p<min?'❌ الإشارة أضعف من الحساسية':p>-8?'❌ الإشارة أقوى من اللازم (Overload)':p-min<3?'⚠️ تعمل بهامش ضعيف':'✅ ضمن الحدود')};
kb.querySelectorAll('input,select').forEach(e=>e.oninput=run);run()}
V[6]=ftth;
nav.insertAdjacentHTML('beforeend','<button data-t="6" aria-pressed="false">محاكاة FTTH</button>');
