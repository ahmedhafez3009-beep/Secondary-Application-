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

const SP=S;
/* ---- أيقونات «طريقة الحل» (مركز x,y؛ تقريبًا ٦٠×٦٠): رسومات الدروس ٥–٨ ---- */
const TURBP=(x,y,h)=>TURB(x,y,h);
const ICN={
 brain:(x,y)=>[[BRAIN(x,y,.6),PUR,'#F3E8F8'],[TGT(x,y,10),R]],
 landx:(x,y)=>[[LAND(x,y,.6),G,LGN],[XX(x,y,2),R]],
 room:(x,y)=>[[RC(x-30,y-26,60,52),N,'#fff'],[MAN(x-16,y-12,30)+MAN(x,y-12,30)+MAN(x+16,y-12,30),N],[RR(x-20,y-24,40,12,5),GR,BUB]],
 widex:(x,y)=>[[ARW(x,y,x-30,y,7)+ARW(x,y,x+30,y,7),N],[XX(x,y-20,1.4),R]],
 tankx:(x,y)=>[[TANK(x,y+14,.3),STL,LST],[XX(x,y,2.2),R]],
 msg:(x,y)=>[[PHN(x-20,y-32,40,64),N,'#fff'],[CHB(x-14,y-14,28,16,1),R,LRD]],
 rumor:(x,y)=>[[RC(x-20,y-26,40,52),N,'#fff'],[`M${x-6},${y-14} v16 M${x-6},${y+8} v3 M${x+6},${y-14} q8,0 6,8 q-6,4 -6,10 M${x+6},${y+10} v3`,R]],
 brainq:(x,y)=>[[BRAIN(x,y,.6),PUR,'#F3E8F8'],[SWIRL(x,y,10),R]],
 bridgec:(x,y)=>[[`M${x-30},${y-6} h60 M${x-30},${y+4} h60 M${x-22},${y+4} v20 M${x+22},${y+4} v20 `,N],[CRK(x,y-14,y+20),R]],
 bldgsh:(x,y)=>[[TEMPLE(x,y+24,.6),N,'#fff'],[SHAKEL(x,y+14,.5),R]],
 post:(x,y)=>[[POSTC(x-30,y-24,60,48),N,'#fff'],[SCIS(x+10,y+26,.5),N]],
 fwd:(x,y)=>[[RR(x-28,y-18,56,36,10),G,LGN],[FWD(x,y,1.3),G]],
 scale:(x,y)=>[[SCALE2(x,y+30,.32),N],[`M${x+29},${y-6} h-12 M${x-34},${y+4} h12`,R]],
 who:(x,y)=>[[MAN(x+10,y-26,50),N],[QM(x-16,y-12,.8),R]],
 stamp:(x,y)=>[[CI(x,y,22)+CI(x,y,16),R,'#fff'],[STAR(x,y,8),R,R]],
 btnx:(x,y)=>[[RR(x-28,y-18,56,36,10),N,'#fff'],[XX(x,y,1.6),R]],
 torch:(x,y)=>[[TORCH(x,y+30,.8),BRN,PAP],[FLAME(x,y-10,.8),FLM,Y]],
 crowd:(x,y)=>[[MANUP(x-20,y-24,40)+MANUP(x,y-30,44)+MANUP(x+20,y-24,40),G]],
 sign:(x,y)=>[[RC(x-30,y-26,60,30)+`M${x},${y+4} v26`,BRN,CREAM],[`M${x-20},${y-16} h40 M${x-20},${y-6} h30`,R]],
 hilal:(x,y)=>[[HILAL(x-8,y,18),G,LGN],[CROSS(x+16,y-20,.8),N]],
 grperase:(x,y)=>[[RR(x-28,y-26,56,52,8),N,'#fff'],[ERASE(x+6,y+10,.6),R,PNKF]],
 pillars:(x,y)=>[[PIL(x-20,y+26,44,.6)+PIL(x+20,y+26,44,.6),BRN,'#fff'],[`M${x-36},${y+28} l12,-12 M${x+40},${y+28} l-10,-14`,R]],
 apps7:(x,y)=>[[PHN(x-24,y-32,48,64),N,'#fff'],[PT(6).map(i=>RR(x-16+(i%3)*12,y-14+Math.floor(i/3)*12,9,9,2)).join(''),R,LRD]],
 circ3:(x,y)=>[[CI(x-12,y-8,16)+CI(x+12,y-8,16)+CI(x,y+12,16),N]],
 tahtawi:(x,y)=>[[MAN(x+8,y-30,56),N],[TURB(x+8,y-30,56),N,'#fff'],[SIEVE(x-18,y+10,.35),BRN,CREAM]],
 snatch:(x,y)=>[[GRABA(x-6,y,.4),OLV,LOL],[PHN(x-30,y-18,22,36),N,'#fff']],
 hacker:(x,y)=>[[HOOD(x,y+20,.42),HCK,'#5A6070'],[LAPT(x,y+26,.5),HCK,LHK]],
 hand5:(x,y)=>[[HAND5(x,y,1),OLV,LOL]],
 stair:(x,y)=>[[STAIR(x+30,y-26,15,13,4),N]],
 trap:(x,y)=>[[TRAP(x,y+22,.5),BRN,CREAM],[MBAG(x,y,.6),YD,Y]],
 plug:(x,y)=>[[PLUG(x,y,1),G,LGN]],
 keys:(x,y)=>[[HAND(x,y+12,1.2),N,SKIN],[KEY2(x-10,y-14,.3),YD]],
 mali:(x,y)=>[[MAN(x,y-30,60),N],[TURB(x,y-30,60),N,'#fff'],[BEARD(x,y-30,60),GR,'#eee']],
 domino:(x,y)=>[[DOMN(x+6,y+16,1.4),N,'#fff']],
 cartx:(x,y)=>[[CART(x,y+24,.6),N],[XX(x,y,2),R]],
 fact:(x,y)=>[[FACT(x,y+26,.5),G,LGN]],
 layers:(x,y)=>[[PHN(x-22,y-32,44,64),N,'#fff'],[RR(x-28,y-26,56,52,8)+RR(x-34,y-20,68,40,8),G]],
 pyr:(x,y)=>[[PYR(x,y+24,.5),YD,SAND],[CI(x+20,y-14,10),R,'#fff']]};
const DRAWI=(o,k,x,y)=>ICN[k](x,y).forEach(([d,c,f],j)=>P(o+j*.08,d,c,3,.4,f));
const SCALE2=(x,y,s=1)=>`M${x},${y} V${F(y-110*s)} M${F(x-90*s)},${F(y-96*s)} H${F(x+90*s)} M${F(x-30*s)},${y} h${F(60*s)} `+[-90,90].map(d=>`M${F(x+d*s)},${F(y-96*s)} l${F(-24*s)},${F(44*s)} M${F(x+d*s)},${F(y-96*s)} l${F(24*s)},${F(44*s)} M${F(x+d*s-30*s)},${F(y-52*s)} q${F(30*s)},${F(24*s)} ${F(60*s)},0 Z `).join('');

/* ============ محرك «قالب ركن الامتحان» (من L7D_p1 = L6D_p1): السؤال ← طريقة الحل ← الإجابة — كل كلمة بتتكتب لحظة نطقها ============ */
const TKS=()=>CUR.filter(k=>!k.p);
const toks=s=>s.replace(/\[\[[\d.]+\]\]/g,' ').trim().split(/\s+/).filter(Boolean);
function TI(sub,n,arr){const t=arr||TKS().map(k=>k.w);let c=0;for(let i=0;i<t.length;i++)if(t[i].includes(sub)){if(c==(n||0))return i;c++}throw new Error('TI: «'+sub+'» مش في: '+t.join(' '))}
const EW=(s,sz)=>s.length*sz*.5;
const MARK0=o=>P(o,'M0,0',N,1,.1);
/* أكبر وقفة في السطر (وقفة التفكير) */
const PZMAX=()=>{const p=CUR.filter(k=>k.p);let b=0;p.forEach((k,i)=>{if(+k.v>+p[b].v)b=i});return b};
function LAY(ws,w,sz,brkSet,w0){const L=[[]];let cw=0;ws.forEach((t,i)=>{const tw=EW(t,sz)+sz*.56,lim=L.length==1&&w0?w0:w;if(L[L.length-1].length&&(cw+tw>lim||(brkSet&&brkSet.has(i)))){L.push([]);cw=0}L[L.length-1].push(i);cw+=tw});return L}
/* كلمات i0..i1 من السطر الحالي، كل كلمة على وقتها (mx=1) */
function FLOW(i0,i1,x,y,w,sz,col,lh,opt={}){const t=TKS(),ws=[];for(let i=i0;i<=i1;i++)ws.push(t[i].w);
 const nl=new Set((opt.nl||[]).map(i=>i-i0)),lines=LAY(ws,w,sz,nl,opt.w0),ch=[],cut=new Set(opt.cut||[]),cf=opt.cf||(()=>col);
 lines.forEach((ln,li)=>{let c=null;ln.forEach(j=>{const i=i0+j;if(!c||c.n>=(opt.mx||1)||cut.has(i)||cf(i)!=c.col){c={a:i,b:i,n:1,ws:[t[i].w],li,col:cf(i)};ch.push(c)}else{c.b=i;c.n++;c.ws.push(t[i].w)}})});
 ch.forEach((c,k)=>{const o=t[c.a].s/OS+(opt.dt||0),s=c.ws.join(' ');if(!k||ch[k-1].li!=c.li)W(o,x,y+c.li*lh,s,sz,c.col);else WC(o,s,c.col);c.it=LASTW});
 return {ch,n:lines.length,last:y+(lines.length-1)*lh}}
function HLR(ch,a,b,o,col,deco){ch.forEach(c=>{if(c.a>=a&&c.b<=b){c.it.hl=T0+o*OS;c.it.hc=col;c.it.hd=deco}})}
const STEP=(o,x,y,n,col)=>{P(o,RR(x,y,30,30,7),col,2.5,.25,'#fff');W(o+.08,x+15,y+22,n,18,col,'middle')};

const AD=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
/* ---- تخطيط السؤال (من L7D_p1، + Q.qw عرض نص السؤال، Q.icw عرض الأيقونة، Q.split الإجابة في خلية جديدة، Q.tabs تابات الأسئلة المدموجة، qr:[from,to,col,gap,occFrom,occTo]) ---- */
const SZS=[[22,34,20,36,21,31],[21,32,19,34,20,29],[20,30,18,32,19,28],[19,28,17,30,18,26],[18,27,16,28,17,25],[17,25,15,26,16,23],[16,24,15,25,15,22]];
function QPARTS(Q){const qt=toks(SP[Q.id+'-س']);
 const rng=(Q.qr||[[null,null,N]]).map(([f,e,c,gp,fo,eo])=>{const a=f==null?qt.findIndex(w=>w.startsWith('«')):TI(f,fo||0,qt);let b;if(e)b=TI(e,eo||0,qt);else{b=qt.length-1;if(Q.ch){b=qt.indexOf('(أ)')-1}}return [a,b,c||N,gp||0]});
 let chs=null;if(Q.ch){chs=['أ','ب','ج','د'].map((l,k,A)=>{const a=qt.indexOf('('+l+')'),b=k<3?qt.indexOf('('+A[k+1]+')')-1:qt.length-1;return {l,a,b}})}
 const at_=toks(SP[Q.id+'-ج']);let a0=Q.a0!=null?TI(Q.a0,0,at_):at_.findIndex(w=>w.startsWith('«')||/^\(.\)$/.test(w));
 /* «ودي إجابة اجتهادية» بتتقال مرة واحدة في 6C.38؛ الإجابات بعدها من غيرها، والبادج «اجتهاد · ص…» بيظهر مع أول الإجابة */
 const tl=at_.length,end=tl-1,nl=(Q.anl||[]).map(([s,n,bk])=>TI(s,n||0,at_)-(bk||0)),t0=-1;
 return {qt,rng,chs,at:at_,a0,tl,end,nl,t0}}
/* محاكاة لفّ نص طريقة الحل: عدد السطور */
function MLINES(Q,w,sz){let n=1,cw=0,first=true;Q.m.forEach(op=>{if(op[0]=='t'){const ws=op[1].split(/\s+/);ws.forEach(s=>{const tw=EW(s,sz)+sz*.56;if(!first&&cw+tw>w){n++;cw=0}first=false;cw+=tw})}else if(op[0]=='nl'){n++;cw=0;first=true}});return n}
function QLAY(Q){const p=QPARTS(Q),top=Q.top||78,X0=20,X1=1046,bs='اجتهاد · '+Q.ap,bw=EW(bs,15)+24;
 const nic=Q.m.filter(o=>o[0]=='ic').length,slot=nic?Math.max(110,nic*(Q.icw||88)):0;
 for(const sz of SZS){const [qs,ql,cs,crow,as,al]=sz,qw=Q.qw||(X1-56-(X0+50));let qn=0;
  let gq=0;p.rng.forEach(([a,b,c,gp])=>{qn+=LAY(p.qt.slice(a,b+1),qw,qs).length;gq+=gp});
  const qh=Math.max(18+gq+qn*ql+(p.chs?2*crow+4:0)+(Q.qx||0)+10,Q.qmin||110);
  const aw=X1-24-(X0+16),an=LAY(p.at.slice(0,p.end+1),aw,as,new Set(p.nl),aw-bw-50-(Q.jr||0)).length+(p.t0>0?LAY(p.at.slice(p.t0),aw,as).length:0),ah=14+an*al+10;
  const ms=Math.min(19,as+1),ml=MLINES(Q,X1-14-(X0+46+slot+(nic?36:0)),ms),mh=Math.max(nic?100:56,18+ml*(ms+10)+14),tot=qh+8+mh+8+(Q.split?0:ah);
  if(top+tot<=526||sz==SZS[SZS.length-1]){const y1=top+qh,m0=y1+8,m1=m0+mh,a0=Q.split?(Q.atop||96):m1+8;return {p,sz,top,X0,X1,qh,qw,bw,bs,ms,slot,nic,q:{y0:top,y1},mb:{x0:X0,x1:X1,y0:m0,y1:m1},ab:{x0:X0,x1:X1,y0:a0,y1:a0+ah},an}}}}
/* (١) السؤال */
function QS(Q){const Lo=QLAY(Q);Q.L=Lo;const {p,sz,X0,X1,qw}=Lo,[qs,ql,cs,crow]=sz,y0=Lo.q.y0,t=TKS();
 if(t.length!=p.qt.length)throw new Error('QS tokens '+Q.id);
 P(.02,RR(X0,y0,X1-X0,Lo.qh,14),N,3,.6,'#fff');STEP(.12,X0+8,y0+8,'١',N);
 P(.05,CI(X1-26,y0+26,17),R,3,.3,R);W(.12,X1-26,y0+33,Q.b,Q.b.length>1?16:20,'#fff','middle');
 if(Q.pg)W(.3,X0+23,y0+62,Q.pg,14,GR,'middle');
 const keyI=(Q.keys||[]).map(([s,n,occ])=>{const a=TI(s,occ||0);return [a,a+(n||1)-1]}),cut=[];keyI.forEach(([a,b])=>cut.push(a,b+1));
 let y=y0+18+ql*.75;Q.F=[];
 p.rng.forEach(([a,b,c,gp])=>{const f=FLOW(a,b,X1-56,y,qw,qs,c,ql,{cut});Q.F.push(f);y=f.last+ql+gp});
 Q.keyI=keyI;y=y-ql+(Q.qx||0);
 if(p.chs){Q.C={};p.chs.forEach(({l,a,b},k)=>{const col=k%2,row=k>>1,cx=col?(X0+X1)/2-22:X1-36,cy=y+crow*(row+1)-4;
  P(t[a].s/OS,CI(cx,cy-7,14),N,2.5,.25,'#fff');W(t[a].s/OS+.05,cx,cy,l,17,N,'middle');
  const f=FLOW(a+1,b,cx-24,cy,440,cs,N,crow);Q.C[l]={f,a,b,cx,cy}})}
 if(CUR.some(k=>k.p)){const i=PZMAX(),v=+CUR.filter(k=>k.p)[i].v;CDR2(atp(i),X0+23,y0+92,13,Math.round(v));if(v>=2)P(atp(i)-.15,HGL(X0+58,y0+92,.28),BRN,2.5,.3,CREAM)}
 if(Q.tabs)Q.tabs.forEach((tb,j)=>{const [t,wd]=Array.isArray(tb)?tb:[tb,null],o=wd?at(wd):.25+j*.1;P(o,RR(X0+50+j*120,y0-14,110,26,8),BRN,2,.2,CREAM);W(o+.05,X0+50+j*120+55,y0+5,t,14,N,'middle')});
 if(Q.qf)Q.qf(Lo)}
/* (٢) طريقة الحل. ops:
   ['t',phrase,col,n,strike]  كتابة عبارة منطوقة كلمة بكلمة (n = رقم التكرار في السطر؛ strike = تتشطب بعد آخر كلمة)
   ['nl'] سطر جديد · ['h',k,word,n] تعليم الكلمة المفتاحية k في السؤال · ['x',word,letter,n] شطب اختيار
   ['ok',word,letter,n] تعليم اختيار (فاضل) · ['ic',word,card|icon,label,n] كارت/أيقونة الجزء من الدرس (+سهم) · ['f',word,fn,n] رسم خاص */
function QMT(Q){const Lo=Q.L,b=Lo.mb,sz=Lo.ms,lh=sz+10;
 P(.02,RR(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0,12),YD,2.5,.4,'#FFFBEA');STEP(.08,b.x0+8,b.y0+8,'٢',YD);
 const nic=Lo.nic,slot=Lo.slot,xR=b.x1-14,xL=b.x0+46+slot+(nic?36:0);
 let cy=b.y0+12+sz,cw=0,first=true,ki=0,arrowed=false,lf=null;Q.icp=[];
 const icx=k=>b.x0+46+slot-(k+.5)*(slot/nic),icy=b.y0+(b.y1-b.y0)/2-(Q.m.some(o=>o[0]=='ic'&&o[3])?8:0);
 Q.m.forEach(op=>{const k=op[0];
  if(k=='t'){const ts=FIND(op[1],op[3]),ws=op[1].split(/\s+/).filter(w=>NRM(w)),its=[];
   ws.forEach((s,i)=>{const tw=EW(s,sz)+sz*.56;if(!first&&cw+tw>xR-xL){cy+=lh;cw=0;first=true}
    if(first){W(ts[i],xR,cy,s,sz,op[2]||N);first=false}else{LASTW=lf;WC(ts[i],s,op[2]||N)}lf=LASTW;its.push(LASTW);cw+=tw});
   if(op[4]){const o=ts[ts.length-1]+.35;its.forEach(it=>{it.hl=T0+o*OS;it.hc='#9AA5AE';it.hd='line-through'});MARK0(o)}}
  else if(k=='nl'){cy+=lh;cw=0;first=true}
  else if(k=='h'){const [x,y]=Q.keyI[op[1]],o=at(op[2],op[3]||0);for(const f of Q.F)HLR(f.ch,x,y,o,R,'underline');MARK0(o)}
  else if(k=='x'){const c=Q.C[op[2]],o=at(op[1],op[3]||0);HLR(c.f.ch,c.a,c.b,o,'#9AA5AE','line-through');P(o,XX(c.cx,c.cy-7,1.3),R,4,.3)}
  else if(k=='ok'){const c=Q.C[op[2]],o=at(op[1],op[3]||0);HLR(c.f.ch,c.a,c.b,o,BLU,'underline');P(o,CI(c.cx,c.cy-7,19),BLU,3,.3)}
  else if(k=='ic'){const o=at(op[1],op[4]||0),x=icx(ki),y=icy;Q.icp.push([x,y]);DRAWI(o,op[2],x,y);if(op[3])W(o+.15,x,b.y1-8,op[3],15,GR,'middle');
   if(!arrowed){P(o+.05,ARW(xL-6,y,b.x0+46+slot-2,y,8),GR,3,.3);arrowed=true}ki++}
  else if(k=='f')op[2](at(op[1],op[3]||0),b,Q)});
 if(cy>b.y1-6)console.warn('QM overflow',Q.id,cy,b.y1)}
/* (٣) الإجابة النموذجية: كارت أخضر مسطّر زي ورقة الامتحان + بادج «اجتهاد · ص…» */
function QJ(Q){const Lo=Q.L,b=Lo.ab,p=Lo.p,[qs,ql,cs,crow,as,al]=Lo.sz,t=TKS();if(t.length!=p.at.length)throw new Error('QJ tokens '+Q.id);
 P(.02,RR(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0,12),G,4,.6,'#fff');STEP(.1,b.x0+8,b.y0+8,'٣',G);
 let rl='';for(let i=0;i<Lo.an;i++)rl+=`M${b.x0+16},${F(b.y0+14+al*.72+i*al+8)} H${b.x1-16} `;P(.15,rl,'#CFE3D6',1.5,.6);
 const aw=b.x1-24-(b.x0+16);
 const f=FLOW(0,p.end,b.x1-24,b.y0+14+al*.72,aw,as,N,al,{w0:aw-Lo.bw-50-(Q.jr||0),nl:p.nl,cf:i=>i<p.a0?G:N});
 if(p.t0>0)FLOW(p.t0,t.length-1,b.x1-24,f.last+al,aw,as,GD,al);
 const m=/^\((.)\)$/.exec(t[p.a0].w);if(m&&Q.C){const c=Q.C[m[1]],o=t[p.a0].s/OS;P(o,CI(c.cx,c.cy-7,21),G,4,.4);HLR(c.f.ch,c.a,c.b,o,G,'underline')}
 const o=t[Math.min(1,t.length-1)].s/OS+.1,bw=Lo.bw;
 P(o,RR(b.x0+46,b.y0+9,bw,28,14),YD,2.5,.3,'#FFF4D6');W(o+.1,b.x0+46+bw-12,b.y0+29,Lo.bs,15,YD);chime(o);
 if(Q.jf)Q.jf(Lo)}
/* سؤال كامل = ٣ سطور في خلية واحدة */
function QQ(Q){L(Q.id+'-س',()=>QS(Q));L(Q.id+'-ح',()=>QMT(Q));L(Q.id+'-ج',()=>{if(Q.split)NXAT(0);QJ(Q)})}
