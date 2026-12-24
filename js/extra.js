['r1','m1','m2'].forEach(k=>D[k][3]+=`
ip domain-name lab.local
username admin secret <YOUR-PASSWORD>
crypto key generate rsa modulus 2048
ip ssh version 2
line vty 0 4
 login local
 transport input ssh`);
const add=(k,t)=>QZ[k].push(...rows(t));
add('CCNP ENCOR 350-401',`أي مرشح في OSPF يلخص المسارات بين المناطق؟|area range على ABR|summary-address على أي راوتر|network statement|passive-interface|summary-address للمسارات الخارجية على ASBR
ما المنفذ الذي يستخدمه NETCONF عادة؟|830 عبر SSH|23|161|443|RESTCONF يستخدم HTTPS
ماذا يفعل Root Guard؟|يمنع المنفذ من أن يصبح طريقاً إلى Root جديد|يعطل المنفذ عند استقبال أي BPDU|يسرع التقارب|يمنع تعلم MAC|تعطيل المنفذ عند أي BPDU هو BPDU Guard`);
add('Network+ N10-009',`أي سجل DNS يشير إلى خادم البريد؟|MX|A|PTR|CNAME|PTR للبحث العكسي
ما فائدة 802.3af؟|تغذية الأجهزة عبر Ethernet|الوسم بين VLAN|التشفير اللاسلكي|دمج الوصلات|وهو معيار PoE
ما المقصود بـ Hot site؟|موقع بديل جاهز للعمل فوراً تقريباً|غرفة خوادم مرتفعة الحرارة|موقع بلا أجهزة|موقع إلكتروني مزدحم|Cold site يحتاج تجهيزاً`);
const n=rows(`منفذ يظهر late collisions، ما السبب المرجح؟|عدم تطابق Duplex|عنوان IP مكرر|خطأ DNS|Native VLAN مختلفة|تأكد من إعداد الطرفين
في Modified EUI-64، ماذا يضاف وسط عنوان MAC؟|FFFE|FFFF|0000|FE80|ويعكس أيضاً البت السابع
أي قنوات 2.4GHz لا تتداخل عادة؟|1 و 6 و 11|1 و 2 و 3|2 و 4 و 8|5 و 7 و 9|المسافة بينها كافية
ما البروتوكول القياسي لاكتشاف الأجهزة المجاورة؟|LLDP|CDP|LACP|ARP|CDP خاص بـ Cisco
أي بروتوكول AAA يشفر كامل محتوى الحزمة؟|TACACS+|RADIUS|SNMPv2|Syslog|RADIUS يخفي كلمة المرور فقط
أي سجل DNS يعطي عنوان IPv6؟|AAAA|A|NS|PTR|A لعنوان IPv4
أي طريقة آمنة لنقل نسخة الإعدادات؟|SCP|TFTP|FTP|Telnet|SCP يعمل فوق SSH
ما أخطر مستوى Syslog رقمياً؟|0 Emergency|7 Debug|5 Notice|3 Error|كلما قل الرقم زادت الخطورة
ما وظيفة Ansible في الشبكات؟|تنفيذ الإعدادات آلياً على عدة أجهزة|توجيه الحزم|فحص الكابلات|توزيع العناوين|يعمل غالباً دون Agent
ماذا يجب تجنبه في prompt لأداة ذكاء اصطناعي عامة؟|إرسال كلمات المرور والبيانات الحساسة|تحديد صيغة الجواب|وصف المشكلة|تحديد الدور المطلوب|صنّف البيانات قبل إرسالها`);
const q=(k,i)=>D11[k][i],a='أساسيات الشبكة (20%)',b='الوصول للشبكة (20%)',c='اتصال IP (25%)',s='خدمات IP (10%)',e='أساسيات الأمن (15%)',f='الأتمتة والبرمجة (10%)';
const V2={'البنية والاتصال (25%)':[...D11[a].filter((_,i)=>i!=1),n[0],n[1],n[2]],
'السويتشنغ والوصول (25%)':[...D11[b],n[3]],
'التوجيه (20%)':D11[c],
'الخدمات والأمن (20%)':[...D11[s],...D11[e],n[4],n[5],n[6]],
'الذكاء الاصطناعي والإدارة (10%)':[...D11[f],n[7],n[8],n[9]]};
for(const k in V2)QZ['CCNA v2.0: '+k]=V2[k];
const order=Object.keys(QZ).sort((x,y)=>y.startsWith('CCNA')-x.startsWith('CCNA'));
names.splice(0,names.length,...order);
const m0=menu;V[5]=()=>{m0();kb.querySelector('h2').insertAdjacentHTML('afterend','<p><b>تنبيه:</b> CCNA v1.1 حتى 2 فبراير 2027، و v2.0 من 3 فبراير 2027. اختبر القسم المناسب لموعدك.</p>')};
nav.firstElementChild.click();
