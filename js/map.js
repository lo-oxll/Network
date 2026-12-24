const N={isp:['ISP',180,28],r1:['R1',180,105],m1:['MLS1',85,200],m2:['MLS2',275,200],a1:['ASW1',85,310],a2:['ASW2',275,310],p1:['PC1 · V10',40,420],p2:['PC2 · V20',135,420],sv:['Server · V30',275,420]};
const L=[['isp','r1'],['r1','m1','10.0.0.0/30',92,142],['r1','m2','10.0.0.4/30',268,142],['m1','m2','Po1 (LACP)',180,192],['a1','m1'],['a1','m2','',0,0,'blk'],['a2','m1','',0,0,'blk'],['a2','m2'],['a1','p1','',0,0,'cu'],['a1','p2','',0,0,'cu'],['a2','sv','',0,0,'cu']];
L[6][5]='';L[7][5]='blk';
const vlans=`vlan 10
 name USERS
vlan 20
 name ACCOUNTING
vlan 30
 name SERVERS
vlan 99
 name MGMT`;
function mls(i){const me=i+1,pr=i?100:110;return `hostname MLS${me}
ip routing
${vlans}
spanning-tree mode rapid-pvst
spanning-tree vlan 10,20,30,99 root ${i?'secondary':'primary'}
ip access-list extended USERS_IN
 deny ip 192.168.10.0 0.0.0.255 192.168.20.0 0.0.0.255
 permit ip any any
interface range g1/0/23-24
 channel-group 1 mode active
 no shutdown
interface port-channel 1
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30,99
interface range g1/0/2-3
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30,99
interface g1/0/1
 no switchport
 ip address 10.0.0.${i?6:2} 255.255.255.252
 ip ospf network point-to-point
 no shutdown
`+[10,20,30,99].map(v=>`interface vlan ${v}
 ip address 192.168.${v}.${me+1} 255.255.255.0
 standby version 2
 standby ${v} ip 192.168.${v}.1
 standby ${v} priority ${pr}
 standby ${v} preempt${v<30?'\n ip helper-address 192.168.30.10':''}${v==10?'\n ip access-group USERS_IN in':''}
 no shutdown`).join('\n')+`
router ospf 1
 router-id ${me+1}.${me+1}.${me+1}.${me+1}
 passive-interface default
 no passive-interface g1/0/1
 no passive-interface vlan 99
 network 10.0.0.0 0.0.0.7 area 0
 network 192.168.0.0 0.0.255.255 area 0`}
function asw(i){return `hostname ASW${i}
${vlans}
spanning-tree mode rapid-pvst
ip dhcp snooping
ip dhcp snooping vlan 10,20,30
no ip dhcp snooping information option
interface range g0/1-2
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30,99
 ip dhcp snooping trust
${(i==1?[[1,10],[2,20]]:[[1,30]]).map(([p,v])=>`interface f0/${p}
 switchport mode access
 switchport access vlan ${v}
 switchport port-security
 spanning-tree portfast
 spanning-tree bpduguard enable${v==30?'\n ip dhcp snooping trust':''}`).join('\n')}
interface vlan 99
 ip address 192.168.99.1${i} 255.255.255.0
 no shutdown
ip default-gateway 192.168.99.1
ip domain-name lab.local
username admin secret <YOUR-PASSWORD>
crypto key generate rsa modulus 2048
ip ssh version 2
line vty 0 4
 login local
 transport input ssh`}
const host=(v,s)=>[`جهاز في VLAN ${v} يأخذ عنوانه من DHCP عبر الـ relay. البوابة 192.168.${v}.1`,'IP addressing, DHCP, DNS, ping','Troubleshooting من الطرف إلى الطرف',`IP: DHCP\nSubnet: 192.168.${v}.0/24\nGateway: 192.168.${v}.1\nDNS: 192.168.30.10\n${s}`];
const D={
isp:['مزود الخدمة. العنوان 203.0.113.1/30 (عنوان توثيقي للمختبر).','Default route, WAN','eBGP (بديل متقدم للمسار الثابت)','interface g0/0\n ip address 203.0.113.1 255.255.255.252\n no shutdown'],
r1:['راوتر الحافة: الخروج للإنترنت وترجمة العناوين.','Static default route, PAT, OSPF, ACL','OSPF path selection, eBGP, CoPP',`hostname R1
interface g0/0
 ip address 203.0.113.2 255.255.255.252
 ip nat outside
 no shutdown
interface g0/1
 ip address 10.0.0.1 255.255.255.252
 ip nat inside
 ip ospf network point-to-point
 no shutdown
interface g0/2
 ip address 10.0.0.5 255.255.255.252
 ip nat inside
 ip ospf network point-to-point
 no shutdown
router ospf 1
 router-id 1.1.1.1
 network 10.0.0.0 0.0.0.7 area 0
 default-information originate
ip route 0.0.0.0 0.0.0.0 203.0.113.1
access-list 1 permit 192.168.0.0 0.0.255.255
ip nat inside source list 1 interface g0/0 overload`],
m1:['القلب/التوزيع الأساسي: STP root و HSRP active.','Inter-VLAN routing, EtherChannel, HSRP, Rapid PVST+','Collapsed core design, تصميم HA, OSPF',mls(0)],
m2:['القلب/التوزيع الاحتياطي: يستلم عند فشل MLS1.','Inter-VLAN routing, EtherChannel, HSRP','HSRP preempt, redundancy, convergence',mls(1)],
a1:['سويتش وصول للمستخدمين والمحاسبة.','VLAN, Trunk, Port security, DHCP snooping, SSH','RSTP tuning, 802.1X, AAA',asw(1)],
a2:['سويتش وصول للخادم.','VLAN, Trunk, PortFast, BPDU Guard','RSTP, حماية طبقة الوصول',asw(2)],
p1:host(10,'الوصول إلى VLAN 20 محظور بـ ACL'),p2:host(20,'لا يتواصل مع VLAN 10 لأن ردوده محظورة'),
sv:['خادم DHCP و DNS و Web بعنوان ثابت.','DHCP, DNS, HTTP','Network services, مراقبة Syslog/SNMP','IP: 192.168.30.10/24\nGateway: 192.168.30.1\nDHCP pool 10: 192.168.10.0/24, gw .10.1\nDHCP pool 20: 192.168.20.0/24, gw .20.1']};
const F=[['سليم',[],[],''],
['تعطل MLS1',['m1'],[],'يصبح MLS2 هو STP root و HSRP active، وتُفتح وصلتا ASW1 و ASW2 مع MLS2. التحقق: show standby brief'],
['قطع ASW1 ← MLS1',[],[4],'يتحول منفذ ASW1 المحجوب نحو MLS2 إلى Forwarding. تبقى البوابة MLS1 عبر Po1. التحقق: show spanning-tree'],
['قطع R1 ← MLS1',[],[1],'يتعلم MLS1 المسار عبر MLS2 (VLAN 99) بواسطة OSPF. التحقق: show ip route ospf'],
['تعطل R1',['r1'],[],'ينقطع الإنترنت (نقطة فشل وحيدة). يبقى التوجيه الداخلي بين VLANs عاملاً.']];
let cur='m1',k=0;
function draw(){const[,off,cut]=F[k];
let h=L.map(([a,b,t,x,y,c],i)=>{const A=N[a],B=N[b];let cl=c||'';
if(k==1&&(i==5||i==7))cl='';if(k==2&&i==5)cl='';
if(off.includes(a)||off.includes(b)||cut.includes(i))cl='down';
return `<line class="ln ${cl}" x1="${A[1]}" y1="${A[2]}" x2="${B[1]}" y2="${B[2]}"/>`+(i==3?`<line class="ln ${cl}" x1="85" y1="206" x2="275" y2="206"/>`:'')+(t?`<text x="${x}" y="${y}">${t}</text>`:'')}).join('');
h+=Object.entries(N).map(([id,[n,x,y]])=>`<g class="n ${id==cur?'sel':''} ${off.includes(id)?'off':''}" data-id="${id}" tabindex="0" role="button"><rect x="${x-40}" y="${y-18}" width="80" height="36" rx="${id=='r1'?18:5}"/><text x="${x}" y="${y+4}">${n}</text></g>`).join('');
s.innerHTML=h;
const[role,a,p,cfg]=D[cur];
d.innerHTML=`<h2>${N[cur][0]}</h2><p>${role}</p><p><b>CCNA:</b> ${a}</p><p><b>CCNP:</b> ${p}</p><pre></pre>`;d.querySelector('pre').textContent=cfg;
f.innerHTML=F.map((q,i)=>`<button data-k="${i}" aria-pressed="${i==k}">${q[0]}</button>`).join('');fx.textContent=F[k][3]}
function pick(e){const g=e.target.closest('.n');if(g){cur=g.dataset.id;draw()}}
s.onclick=pick;s.onkeydown=e=>{if(e.key=='Enter')pick(e)};
f.onclick=e=>{if(e.target.dataset.k){k=+e.target.dataset.k;draw()}};
draw();
