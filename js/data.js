const rows=s=>s.trim().split('\n').map(x=>x.split('|'));
const G=rows(`OSI|نموذج من 7 طبقات لوصف الاتصال
TCP|نقل موثوق مع تأكيد الاستلام
UDP|نقل سريع دون تأكيد
IP Address|العنوان المنطقي للجهاز
MAC Address|العنوان الفيزيائي لبطاقة الشبكة (48 بت)
Subnet Mask|يفصل جزء الشبكة عن جزء الجهاز
CIDR|كتابة القناع بصيغة /24
VLSM|تقسيم الشبكة بأقنعة مختلفة الطول
Default Gateway|المخرج إلى الشبكات الأخرى
ARP|يعرف عنوان MAC من عنوان IPv4
ICMP|رسائل الفحص والأخطاء (ping)
DNS|يحول الاسم إلى عنوان IP
DHCP|يوزع العناوين تلقائياً
NAT / PAT|ترجمة العناوين الخاصة إلى عامة
Switch|يمرر الإطارات حسب MAC
Router|يمرر الحزم حسب IP
VLAN|شبكة منطقية مستقلة داخل السويتش
Trunk|وصلة تحمل عدة VLAN
802.1Q|معيار وسم إطارات VLAN
STP|يمنع الحلقات في الطبقة الثانية
EtherChannel|دمج عدة وصلات في وصلة منطقية
LACP|بروتوكول قياسي لبناء EtherChannel
HSRP|بوابة احتياطية من Cisco
VRRP|بوابة احتياطية بمعيار مفتوح
OSPF|توجيه داخلي يعتمد حالة الوصلة
EIGRP|توجيه متقدم طورته Cisco
BGP|التوجيه بين الأنظمة المستقلة
ACL|قواعد سماح ومنع للحركة
AAA|المصادقة والتخويل والمحاسبة
802.1X|التحقق من الهوية قبل فتح المنفذ
QoS|إعطاء أولوية لأنواع من الحركة
SNMP|مراقبة الأجهزة
Syslog|جمع رسائل السجل
NTP|مزامنة الوقت
VPN|نفق آمن عبر شبكة عامة
GRE|نفق دون تشفير
IPsec|تشفير وحماية حزم IP
VRF|جداول توجيه منفصلة على جهاز واحد
VXLAN|تمديد الطبقة الثانية فوق الطبقة الثالثة
SDN|فصل التحكم عن تمرير البيانات
REST API|إدارة الأجهزة برمجياً عبر HTTP
JSON|صيغة لتبادل البيانات
PoE|تغذية الأجهزة بالكهرباء عبر كابل الشبكة
WLC|متحكم مركزي بنقاط الوصول اللاسلكية`);
const I=[['طبقات OSI',`7 Application\n6 Presentation\n5 Session\n4 Transport (Segment)\n3 Network (Packet)\n2 Data Link (Frame)\n1 Physical (Bits)`],
['المنافذ',`FTP 20,21/TCP   SSH 22   Telnet 23\nSMTP 25   DNS 53 TCP/UDP   DHCP 67,68/UDP\nTFTP 69/UDP   HTTP 80   POP3 110\nNTP 123/UDP   IMAP 143   SNMP 161,162/UDP\nBGP 179/TCP   HTTPS 443   Syslog 514/UDP`],
['Administrative Distance',`Connected 0\nStatic 1\neBGP 20\nEIGRP 90\nOSPF 110\nIS-IS 115\nRIP 120\niBGP 200`],
['العناوين',`Private: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16\nAPIPA: 169.254.0.0/16\nLoopback: 127.0.0.0/8, ::1\nIPv6 Link-local: FE80::/10\nIPv6 Unique local: FC00::/7\nIPv6 Global: 2000::/3\nIPv6 Multicast: FF00::/8`],
['STP',`Root: أقل Priority ثم أقل MAC\nCost: 10M=100, 100M=19, 1G=4, 10G=2\nRSTP roles: Root, Designated, Alternate, Backup\nStates: Discarding, Learning, Forwarding`],
['OSPF',`حالات الجوار: Down, Init, 2-Way, ExStart, Exchange, Loading, Full\nيجب تطابق: Area, Subnet, Timers, Authentication, MTU\nHello/Dead على Ethernet: 10/40 ثانية`],
['الكابلات واللاسلكي',`Cat5e: 1G حتى 100m\nCat6: 10G حتى 55m\nCat6a: 10G حتى 100m\nSingle-mode: مسافات طويلة، Multi-mode: قصيرة\n2.4GHz: القنوات غير المتداخلة 1,6,11\nالأمن: WPA2 (AES)، WPA3 (SAE)`],
['استكشاف الأعطال',`1. افحص الكابل وحالة المنفذ: show ip interface brief\n2. VLAN و Trunk: show vlan brief, show interfaces trunk\n3. العنوان والبوابة: ipconfig /all\n4. التوجيه: show ip route\n5. ACL و NAT: show access-lists, show ip nat translations`]];
const X=rows(`VLAN و Trunk|ASW1|show vlan brief ; show interfaces trunk|كل منفذ في VLAN الصحيحة
Inter-VLAN و ACL|PC1 ← PC2|ping 192.168.20.x ; show access-lists|يفشل ويزيد عداد deny
STP|ASW1|show spanning-tree vlan 10|المنفذ نحو MLS2 بحالة Alternate
EtherChannel|MLS1|show etherchannel summary|Po1 (SU) والمنافذ (P)
HSRP|MLS1: interface range g1/0/1-3 , port-channel 1 ثم shutdown|على MLS2: show standby brief|MLS2 يصبح Active
OSPF|MLS1|show ip ospf neighbor ; show ip route ospf|جوار Full ومسار افتراضي
PAT|PC1 ثم R1|ping 203.0.113.1 ; show ip nat translations|ظهور ترجمة على 203.0.113.2
DHCP Relay|PC1|ipconfig /renew ; show ip dhcp snooping binding (على ASW1)|عنوان من 192.168.10.0/24
Port Security|ASW1: وصّل جهازاً آخر على f0/1|show port-security interface f0/1|المنفذ Secure-shutdown (أعده بـ shutdown ثم no shutdown)
BPDU Guard|وصّل سويتشاً على منفذ PortFast|show interfaces status err-disabled|يتعطل المنفذ
SSH|PC في المختبر|ssh -l admin 192.168.99.11|دخول بكلمة المرور
Static Route|R1|show ip route static|المسار S* نحو 203.0.113.1
IPv6 (إضافية)|R1: ipv6 unicast-routing ثم على g0/1: ipv6 address 2001:db8:1::1/64|show ipv6 interface brief|ظهور العنوان العام و Link-local
NTP (إضافية)|MLS1: ntp server 10.0.0.1 ، و R1: ntp master 3|show ntp status|synchronized بعد دقائق`);
const main=document.querySelector('main'),maps=[...main.querySelectorAll(':scope>section')];
main.querySelector('header').insertAdjacentHTML('afterend','<nav>'+['المخطط','المصطلحات','المعلومات','التجارب','حاسبة Subnet'].map((t,i)=>`<button data-t="${i}" aria-pressed="${!i}">${t}</button>`).join('')+'</nav>');
main.insertAdjacentHTML('beforeend','<section id="kb" hidden></section>');
const kb=document.getElementById('kb'),nav=main.querySelector('nav');
const det=(t,b)=>`<details><summary>${t}</summary>${b}</details>`;
function calc(v){const m=v.trim().match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)\/(\d+)$/);if(!m||m.slice(1,5).some(x=>x>255)||m[5]>32)return 'اكتب مثل: 192.168.10.77/26';
const p=+m[5],ip=m.slice(1,5).reduce((a,x)=>a*256+ +x,0),size=2**(32-p),net=ip-ip%size,bc=net+size-1,s=n=>[24,16,8,0].map(b=>(n>>>b)&255).join('.');
return `Mask:      ${s(2**32-size)}\nNetwork:   ${s(net)}\nBroadcast: ${p<31?s(bc):'-'}\nHosts:     ${s(p<31?net+1:net)} - ${s(p<31?bc-1:bc)}\nUsable:    ${p<31?size-2:size}`}
const V=[null,
()=>{kb.innerHTML='<h2>المصطلحات</h2><input placeholder="ابحث" aria-label="ابحث"><div></div>';const q=kb.querySelector('input'),o=kb.querySelector('div');(q.oninput=()=>o.innerHTML=G.filter(g=>g.join(' ').toLowerCase().includes(q.value.toLowerCase())).map(g=>`<p><b><bdi>${g[0]}</bdi></b>: ${g[1]}</p>`).join('')||'<p>لا توجد نتيجة، جرّب كلمة أخرى.</p>')()},
()=>kb.innerHTML='<h2>المعلومات</h2>'+I.map(([t,b])=>det(t,`<pre dir="auto">${b}</pre>`)).join(''),
()=>kb.innerHTML='<h2>التجارب</h2><p>طبّقها في Packet Tracer أو أجهزة حقيقية بعد إدخال إعدادات المخطط.</p>'+X.map(([t,w,c,r])=>det(t,`<p>المكان: <bdi>${w}</bdi></p><pre>${c.replaceAll(' ; ','\n')}</pre><p>النتيجة المتوقعة: ${r}</p>`)).join(''),
()=>{kb.innerHTML='<h2>حاسبة Subnet</h2><input dir="ltr" value="192.168.10.77/26" aria-label="العنوان"><pre></pre>';const q=kb.querySelector('input'),o=kb.querySelector('pre');(q.oninput=()=>o.textContent=calc(q.value))()}];
nav.onclick=e=>{const t=e.target.dataset.t;if(t===undefined)return;[...nav.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));maps.forEach(s=>s.hidden=t!=='0');kb.hidden=t==='0';if(t!=='0')V[t]()};
