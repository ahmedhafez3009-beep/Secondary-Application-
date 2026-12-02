/* ============ L8_p1: موتيفات الدرس ٨ «الموبايل والحساب» (مشتركة بين L8A وL8C وL8D) ============
   الموبايل = البلد · خطف الموبايل = الاحتلال العسكري · الهاكر = الاستعمار الجديد · الباسورد = مفتاح الدرس ١ = السيادة
   كل الدوال بترجع path (إحداثيات محلية للخلية)، إلا اللي بتبدأ بـ o فهي بترسم على طول */
const HCK='#3B3F4A',LHK='#C9CDD6',WFC='#2E86C1',SCRC='#EAF4FB',PNKF='#F6D6D2';
let CIX=1;const NX=()=>{const r=Math.floor(CIX/3),k=CIX%3,c=r%2?2-k:k;CIX++;go(c,r)};
/* موبايل: x,y الركن العلوي اليمين.. لأ: الركن العلوي الشمال، w,h */
const PHN=(x,y,w,h)=>RR(x,y,w,h,Math.round(Math.min(w,h)*.14))+RC(x+6,y+16,w-12,h-34)+`M${F(x+w/2-8)},${y+h-9} h16 `;
const PHS=(x,y,w,h)=>({x:x+6,y:y+16,w:w-12,h:h-34});
/* وايفاي: x,y النقطة اللي تحت */
const WIFI=(x,y,s=1)=>CI(x,y,+F(3*s))+[11,21,31].map(r=>ARC(x,y,+F(r*s),-Math.PI*.8,-Math.PI*.2)).join(' ');
/* هاكر بكابيشون: x المنتصف، y تحت الكتاف */
const HOOD=(x,y,s=1)=>`M${F(x-52*s)},${y} Q${F(x-52*s)},${F(y-46*s)} ${F(x-28*s)},${F(y-58*s)} Q${F(x-36*s)},${F(y-112*s)} ${x},${F(y-116*s)} Q${F(x+36*s)},${F(y-112*s)} ${F(x+28*s)},${F(y-58*s)} Q${F(x+52*s)},${F(y-46*s)} ${F(x+52*s)},${y} Z `;
const HFACE=(x,y,s=1)=>EL(x,+F(y-80*s),+F(17*s),+F(22*s));
function HACKER(o,x,y,s=1){P(o,HOOD(x,y,s),HCK,3,.4,'#5A6070');P(o+.15,HFACE(x,y,s),HCK,2,.2,'#23262d');
 P(o+.25,`M${F(x-9*s)},${F(y-84*s)} h${F(5*s)} M${F(x+4*s)},${F(y-84*s)} h${F(5*s)}`,'#9BE7A8',3,.1);
 P(o+.3,LAPT(x,+F(y+14*s),1.1*s),HCK,3,.3,LHK)}
/* إيد بكُم عسكري جاية من اليمين بتخطف: x,y طرف الإيد */
const GRABA=(x,y,s=1)=>RC(+F(x+16*s),+F(y-14*s),+F(110*s),+F(28*s))+`M${F(x+30*s)},${F(y-14*s)} v${F(28*s)} M${F(x+38*s)},${F(y-14*s)} v${F(28*s)} `;
const GRABH=(x,y,s=1)=>`M${F(x+16*s)},${F(y-12*s)} q${F(-22*s)},${F(-4*s)} ${F(-26*s)},${F(6*s)} q${F(10*s)},${F(2*s)} ${F(14*s)},${F(4*s)} q${F(-14*s)},${F(6*s)} ${F(-12*s)},${F(12*s)} q${F(12*s)},0 ${F(24*s)},${F(2*s)} Z `;
function SNATCH(o,x,y,s=1){P(o,GRABA(x,y,s),OLV,3,.3,LOL);P(o+.1,GRABH(x,y,s),N,3,.2,SKIN)}
/* شريحة كمبيوتر */
const CHIP=(x,y,s=1)=>RC(+F(x-18*s),+F(y-18*s),+F(36*s),+F(36*s))+RC(+F(x-9*s),+F(y-9*s),+F(18*s),+F(18*s))+[-10,0,10].map(d=>`M${F(x+d*s)},${F(y-18*s)} v${F(-8*s)} M${F(x+d*s)},${F(y+18*s)} v${F(8*s)} M${F(x-18*s)},${F(y+d*s)} h${F(-8*s)} M${F(x+18*s)},${F(y+d*s)} h${F(8*s)} `).join('');
/* قناع مسرح */
const TMASK=(x,y,s=1)=>`M${F(x-24*s)},${F(y-26*s)} Q${x},${F(y-36*s)} ${F(x+24*s)},${F(y-26*s)} Q${F(x+26*s)},${F(y+10*s)} ${x},${F(y+30*s)} Q${F(x-26*s)},${F(y+10*s)} ${F(x-24*s)},${F(y-26*s)} Z `;
const TMASKF=(x,y,s=1)=>EL(+F(x-10*s),+F(y-10*s),+F(6*s),+F(4*s))+EL(+F(x+10*s),+F(y-10*s),+F(6*s),+F(4*s))+`M${F(x-12*s)},${F(y+8*s)} q${F(12*s)},${F(12*s)} ${F(24*s)},0 `;
function MASKT(o,x,y,s=1){P(o,TMASK(x,y,s),MSK,3,.3,LMS);P(o+.1,TMASKF(x,y,s),MSK,2.5,.2)}
/* عملة */
function COINO(o,x,y,r){P(o,COIN(x,y,r),YD,3,.3,Y);P(o+.1,`M${x},${F(y-r*.4)} v${F(r*.8)}`,YD,3,.1)}
/* فخ فيران: x المنتصف، y القاعدة */
const TRAP=(x,y,s=1)=>RR(+F(x-56*s),+F(y-12*s),+F(112*s),+F(12*s),+F(4*s))+`M${F(x-30*s)},${F(y-12*s)} V${F(y-48*s)} H${F(x+30*s)} V${F(y-12*s)} `+CI(+F(x-30*s),+F(y-16*s),+F(6*s));
/* عربية تسوّق: x المنتصف، y العجل */
const CART=(x,y,s=1)=>`M${F(x+54*s)},${F(y-62*s)} h${F(-12*s)} l${F(-10*s)},${F(44*s)} h${F(-64*s)} l${F(-10*s)},${F(-34*s)} h${F(84*s)} `+CI(+F(x+20*s),+F(y-4*s),+F(6*s))+CI(+F(x-26*s),+F(y-4*s),+F(6*s));
/* رف سيرفرات */
const SERV=(x,y,w,h)=>RC(x,y,w,h)+PT(4).map(i=>`M${x+6},${F(y+(i+1)*h/5)} h${w-12} `).join('')+PT(5).map(i=>CI(x+w-12,+F(y+(i+.5)*h/5),2.5)).join('');
/* دماغ: x,y المركز */
const BRAIN=(x,y,s=1)=>`M${x},${F(y-30*s)} Q${F(x-20*s)},${F(y-42*s)} ${F(x-34*s)},${F(y-24*s)} Q${F(x-52*s)},${F(y-14*s)} ${F(x-42*s)},${F(y+6*s)} Q${F(x-48*s)},${F(y+28*s)} ${F(x-22*s)},${F(y+28*s)} Q${F(x-10*s)},${F(y+38*s)} ${x},${F(y+26*s)} Q${F(x+10*s)},${F(y+38*s)} ${F(x+22*s)},${F(y+28*s)} Q${F(x+48*s)},${F(y+28*s)} ${F(x+42*s)},${F(y+6*s)} Q${F(x+52*s)},${F(y-14*s)} ${F(x+34*s)},${F(y-24*s)} Q${F(x+20*s)},${F(y-42*s)} ${x},${F(y-30*s)} Z M${x},${F(y-30*s)} V${F(y+26*s)} M${F(x-30*s)},${F(y-6*s)} q${F(10*s)},${F(-8*s)} ${F(18*s)},${F(2*s)} M${F(x+30*s)},${F(y+6*s)} q${F(-10*s)},${F(8*s)} ${F(-18*s)},${F(-2*s)} `;
function BRAINT(o,x,y,s=1){P(o,BRAIN(x,y,s),PUR,3,.4,'#F3E8F8');P(o+.2,TGT(x,y,+F(16*s)),R,3,.3)}
/* دايرة تحميل بتلف */
const LOADC=(x,y,r)=>ARC(x,y,r,-Math.PI/2,Math.PI*.9)+`M${F(x+r*Math.cos(Math.PI*.9))},${F(y+r*Math.sin(Math.PI*.9))} l-6,-8 M${F(x+r*Math.cos(Math.PI*.9))},${F(y+r*Math.sin(Math.PI*.9))} l9,-4 `;
/* شاحن */
const PLUG=(x,y,s=1)=>RR(+F(x-14*s),+F(y-20*s),+F(28*s),+F(26*s),+F(5*s))+`M${F(x-6*s)},${F(y-20*s)} v${F(-12*s)} M${F(x+6*s)},${F(y-20*s)} v${F(-12*s)} M${x},${F(y+6*s)} q0,${F(26*s)} ${F(-24*s)},${F(30*s)} `;
/* بطارية: x,y الركن الشمال فوق */
const BATT=(x,y,s=1)=>RR(x,y,+F(40*s),+F(20*s),3)+RC(+F(x+40*s),+F(y+6*s),+F(4*s),+F(8*s));
const BATL=(x,y,s=1)=>RC(+F(x+3*s),+F(y+3*s),+F(7*s),+F(14*s));
/* فقاعة شات صغيرة */
const CHB=(x,y,w,h,me)=>RR(x,y,w,h,8)+(me?`M${x+w-10},${y+h} l8,8 l-2,-8 `:`M${x+10},${y+h} l-8,8 l2,-8 `);
/* شاشة جروب شات: x,y ركن الشاشة؛ w,h */
function GRPS(o,x,y,w,h,col){P(o,RR(x,y,w,h,12),col||N,3,.4,'#fff');P(o+.1,`M${x},${y+34} h${w}`,col||N,2,.2);P(o+.15,CI(x+w-20,y+17,10),G,2,.2,LGN)}
/* ممحاة */
const ERASE=(x,y,s=1)=>`M${F(x-30*s)},${F(y+10*s)} l${F(20*s)},${F(-30*s)} h${F(44*s)} l${F(-20*s)},${F(30*s)} Z M${F(x-14*s)},${F(y-14*s)} l${F(-16*s)},${F(24*s)} `;
/* إيدين ماسكين في بعض */
const HANDS2=(x,y,s=1)=>`M${F(x-70*s)},${F(y+20*s)} Q${F(x-40*s)},${F(y+2*s)} ${F(x-12*s)},${y} M${F(x+70*s)},${F(y+20*s)} Q${F(x+40*s)},${F(y+2*s)} ${F(x+12*s)},${y} `+EL(x,y,+F(16*s),+F(11*s))+`M${F(x-6*s)},${F(y-10*s)} v${F(20*s)} M${F(x+4*s)},${F(y-10*s)} v${F(20*s)} `;
const HANDSX=(x,y,s=1)=>`M${F(x-70*s)},${F(y+20*s)} Q${F(x-46*s)},${F(y+2*s)} ${F(x-24*s)},${y} M${F(x+70*s)},${F(y+20*s)} Q${F(x+46*s)},${F(y+2*s)} ${F(x+24*s)},${y} `+EL(+F(x-22*s),y,+F(9*s),+F(8*s))+EL(+F(x+22*s),y,+F(9*s),+F(8*s));
/* وش مطاطي (إحباط) */
const RFACE=(x,y,s=1)=>`M${F(x-20*s)},${F(y-22*s)} Q${x},${F(y-32*s)} ${F(x+20*s)},${F(y-22*s)} Q${F(x+26*s)},${F(y+20*s)} ${F(x+12*s)},${F(y+34*s)} Q${x},${F(y+40*s)} ${F(x-12*s)},${F(y+34*s)} Q${F(x-26*s)},${F(y+20*s)} ${F(x-20*s)},${F(y-22*s)} Z M${F(x-10*s)},${F(y-6*s)} v${F(6*s)} M${F(x+10*s)},${F(y-6*s)} v${F(6*s)} M${F(x-10*s)},${F(y+20*s)} q${F(10*s)},${F(-8*s)} ${F(20*s)},0 `;
/* فقاعة صابون */
const SOAP=(x,y,r)=>CI(x,y,r)+ARC(x,y,+F(r*.8),-Math.PI*.9,-Math.PI*.6);
/* سهم «إعادة توجيه» */
const FWD=(x,y,s=1)=>`M${F(x-16*s)},${F(y+12*s)} Q${F(x-14*s)},${F(y-6*s)} ${F(x+8*s)},${F(y-6*s)} M${F(x+2*s)},${F(y-14*s)} l${F(8*s)},${F(8*s)} l${F(-8*s)},${F(8*s)} `;
/* بوست سوشيال: x,y الركن، w,h */
const POSTC=(x,y,w,h)=>RR(x,y,w,h,10)+CI(x+w-20,y+18,9)+`M${x+w-36},${y+14} h${-Math.round(w*.35)} M${x+w-36},${y+24} h${-Math.round(w*.2)} `;
/* نوتة موسيقى */
const NOTEM=(x,y,s=1)=>EL(x,y,+F(8*s),+F(6*s))+`M${F(x+8*s)},${y} V${F(y-32*s)} q${F(10*s)},${F(4*s)} ${F(14*s)},${F(14*s)} `;
/* كيبورد */
const KBD=(x,y,w,h)=>RR(x,y,w,h,6)+PT(3).map(i=>`M${x+8},${F(y+(i+1)*h/4)} h${w-16} `).join('')+PT(5).map(i=>`M${F(x+(i+1)*w/6)},${y+4} v${h-8} `).join('');
/* ظل ملثّم */
function MASKD(o,x,y,h){P(o,MAN(x,y,h),'#444',4,.4);P(o+.1,CI(x,+F(y+h*.15),+F(h*.15)),'#444',3,.2,'#555');P(o+.2,`M${F(x-h*.13)},${F(y+h*.13)} h${F(h*.26)}`,'#ddd',3,.1)}
/* مبنى دولة بأعمدة + خطوط هزّة */
const SHAKEL=(x,y,s=1)=>`M${F(x-70*s)},${F(y-40*s)} q-6,-8 0,-16 M${F(x-80*s)},${F(y-30*s)} q-6,-8 0,-16 M${F(x+70*s)},${F(y-40*s)} q6,-8 0,-16 M${F(x+80*s)},${F(y-30*s)} q6,-8 0,-16 `;
/* عمود (ركيزة): x المنتصف، y القاعدة، h */
const PIL=(x,y,h,s=1)=>RC(+F(x-14*s),+F(y-h),+F(28*s),h)+`M${F(x-22*s)},${F(y-h)} h${F(44*s)} M${F(x-22*s)},${y} h${F(44*s)} M${F(x-5*s)},${F(y-h+8)} V${y-8} `;
/* نيشان صغير */
const XTGT=(x,y,r)=>TGT(x,y,r)+`M${x-r-6},${y} h${2*r+12} M${x},${y-r-6} v${2*r+12}`;
/* عدسة مكبرة (LENS موجود) + كرسي قرار CHR موجود */
/* خيط (من نقطة لنقطة متموج) */
const STRG=(x1,y1,x2,y2)=>`M${x1},${y1} Q${F((x1+x2)/2+20)},${F((y1+y2)/2-30)} ${x2},${y2} `;
/* إيد روبوت */
const ROBH=(x,y,s=1)=>RC(+F(x-10*s),+F(y-60*s),+F(20*s),+F(40*s))+RC(+F(x-16*s),+F(y-20*s),+F(32*s),+F(16*s))+`M${F(x-12*s)},${F(y-4*s)} v${F(14*s)} M${x},${F(y-4*s)} v${F(16*s)} M${F(x+12*s)},${F(y-4*s)} v${F(14*s)} `+CI(x,+F(y-40*s),+F(4*s));
/* خريطة أرض صغيرة (بقعة) */
const LAND=(x,y,s=1)=>BLOB(+F(x-40*s),+F(y-24*s),+F(80*s),+F(48*s));
/* ورقة «؟!» */
function RUMOR(o,x,y,s=1){P(o,RC(+F(x-22*s),+F(y-28*s),+F(44*s),+F(56*s)),N,3,.3,'#fff');W(o+.1,x,+F(y+10*s),'؟!',+F(26*s),R,'middle')}
/* تلات عمدان الهوية: x الأيمن، y القاعدة، h */
const PIL3X=[0,-110,-220];
/* موتيفات الدروس اللي فاتت */
const HAND5=(x,y,s=1)=>`M${F(x-24*s)},${F(y+18*s)} Q${x},${F(y+26*s)} ${F(x+24*s)},${F(y+18*s)} `+[-18,-9,0,9,18].map((d,i)=>`M${F(x+d*s-3.5*s)},${F(y+18*s)} V${F(y-6*s-[0,7,10,7,2][i]*s)} a${F(3.5*s)},${F(3.5*s)} 0 0,1 ${F(7*s)},0 V${F(y+18*s)} `).join('');
const DOMN=(x,y,s=1)=>PT(3).map(i=>{const cx=x-16*s+i*16*s,a=-.35*i;const r=(px,py)=>[F(cx+px*Math.cos(a)-py*Math.sin(a)),F(y+px*Math.sin(a)+py*Math.cos(a))];return 'M'+[r(-5*s,0),r(5*s,0),r(5*s,-26*s),r(-5*s,-26*s)].join(' L')+' Z '}).join('');
const CANT=(x,y,s=1)=>RC(+F(x-26*s),+F(y-30*s),+F(52*s),+F(30*s))+RC(+F(x-26*s),+F(y-42*s),+F(52*s),+F(12*s))+RC(+F(x-8*s),+F(y-20*s),+F(16*s),+F(20*s));
const KEY2=(x,y,s=1)=>KEY(x,y,s)+KEY(+F(x+8*s),+F(y+14*s),s);
/* المفتاحين في إيد مصرية */
function KEYH(o,x,y,s=1){P(o,HAND(x,y,1.6*s),N,3,.3,SKIN);P(o+.12,KEY2(+F(x-14*s),+F(y-30*s),.42*s),YD,4,.3)}
/* الكانتين بعلم مصر */
function CANTF(o,x,y,s=1){P(o,CANT(x,y,s),BRN,3,.3,CREAM);EFLAG(o+.12,+F(x+20*s),+F(y-42*s),.45*s)}
/* عسكري بقبعة ماشي */
function SOLDW(o,x,y,h){BRIT(o,x,y,h)}
/* مسرح العرايس الصغير */
const PUPS=(x,y,s=1)=>RC(+F(x-50*s),+F(y-10*s),+F(100*s),+F(14*s))+`M${F(x-50*s)},${F(y-80*s)} h${F(100*s)} `+[-20,20].map(d=>`M${F(x+d*s)},${F(y-80*s)} V${F(y-48*s)} `).join('')+MAN(+F(x-20*s),+F(y-48*s),+F(38*s))+MAN(+F(x+20*s),+F(y-48*s),+F(38*s));
/* الشعلة (سباق الشعلة) */
function TORCHO(o,x,y,s=1){TCH(o,x,y,s)}
/* كارت مرجع صغير (لأيقونات المراجعة والتدريبات) */
const LIGHTC=(o,x,y,w,h,col)=>P(o,RR(x,y,w,h,8),col||G,3,.3,'#fff');
/* ختم سنة صغير */
const YRS=(o,x,y,t,col,sz)=>W(o,x,y,t,sz||20,col||R,'middle');
/* سؤال بوقفة رقم i: «؟» دهبي + حلقة عدّ n ثواني */
const RQN=(i,qx,qy,n)=>{Q(atp(i),qx,qy,Math.min(n,2.9));CDR2(atp(i),qx-80,qy-10,14,n)};
