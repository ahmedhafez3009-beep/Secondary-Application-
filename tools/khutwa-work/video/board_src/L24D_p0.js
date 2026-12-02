/* ============ السبورة L24X: الدرس ٢٤ (helpers: لقطة L23A_p0 + إضافات الدرس ٢٢ (الشنطة والحَكَم والخوذة) + إضافات الدرس ٢٤ في الآخر) ============ */
const BLU='#3E8FCF',BRN='#B8860B',SKY='#DCEEFB',PUR='#8E44AD',CREAM='#FBF3DC',PAP='#F3D9B8',SKIN='#D9A877',LGN='#d9f0e3',BUB='#EEF8F1';
/* خريطة مصر (نفس موتيف السبورة A45): وحدة 400×300 */
const EGU={W:[[0,300],[0,6]],N:[[0,6],[40,12],[74,8],[131,25],[165,12],[181,5],[205,0],[228,3],[245,10],[280,16],[309,9]],E:[[309,9],[333,66]],AQ:[[333,66],[311,122]],SG:[[311,122],[290,95],[252,52]],RS:[[252,52],[262,80],[296,136],[345,215],[400,300]],
 NL:[[212,300],[240,262],[265,234],[262,200],[259,169],[242,173],[225,150],[208,137],[203,100],[210,48]]};
const mp=(pts,x,y,s,dx,dy)=>pts.map((p,i)=>(i?'L':'M')+(x+p[0]*s+(dx||0)).toFixed(0)+','+(y+p[1]*s+(dy||0)).toFixed(0)).join(' ')+' ';
const EGO=(x,y,s)=>mp([].concat(EGU.W,EGU.N.slice(1),EGU.E.slice(1),EGU.AQ.slice(1),EGU.SG.slice(1),EGU.RS.slice(1)),x,y,s)+'Z';
const NILE=(x,y,s)=>{const q=EGU.NL.map(p=>[Math.round(x+p[0]*s),Math.round(y+p[1]*s)]);let d=`M${q[0]}`;for(let i=1;i<q.length-1;i++)d+=` Q${q[i]} ${[(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2]}`;
 const c=q[q.length-1],f=(u,v)=>`${Math.round(x+u*s)},${Math.round(y+v*s)}`;return d+` L${c} M${c} L${f(181,5)} M${c} L${f(228,3)} `};
const DELTA=(x,y,s)=>mp([[210,48],[181,5],[205,0],[228,3]],x,y,s)+'Z ';
const WV=(x,y,n,w)=>`M${x},${y} q${w/2},${-w*.4} ${w},0 `+Array(n-1).fill(`t${w},0`).join(' ')+' ';
const HOUSE=(x,y,s=1)=>`M${x},${y} v${-12*s} l${9*s},${-8*s} l${9*s},${8*s} v${12*s} Z `;
const COLS=(xs,y1,y2)=>xs.map(x=>`M${x-20},${y1} V${y2} M${x+20},${y1} V${y2} M${x-27},${y1+12} Q${x},${y1+30} ${x+27},${y1+12} `);
const FEN=(x,y)=>`M${x-30},${y} h60 M${x-24},${y} v-24 M${x-10},${y} v-20 M${x+4},${y} v-20 M${x+18},${y} v-20 M${x-24},${y-12} h48 `;
const HAND=(x,y,s)=>`M${x-9*s},${y} v${-15*s} M${x-3*s},${y} v${-20*s} M${x+3*s},${y} v${-20*s} M${x+9*s},${y} v${-15*s} M${x-12*s},${y} v${10*s} q${12*s},${10*s} ${24*s},0 v${-10*s} M${x+12*s},${y+4*s} l${8*s},${-9*s} `;
const F=n=>(+n).toFixed(1);
const ARW=(x1,y1,x2,y2,h=11)=>{const a=Math.atan2(y2-y1,x2-x1);return `M${x1},${y1} L${x2},${y2} M${x2},${y2} L${F(x2-h*Math.cos(a-.5))},${F(y2-h*Math.sin(a-.5))} M${x2},${y2} L${F(x2-h*Math.cos(a+.5))},${F(y2-h*Math.sin(a+.5))} `};
const RC=(x,y,w,h)=>`M${x},${y} h${w} v${h} h${-w} Z `;
const TICK=(x,y,s=1)=>`M${x-7*s},${y} l${5*s},${5*s} l${9*s},${-10*s} `;
const XX=(x,y,s=1)=>`M${x-7*s},${y-7*s} l${14*s},${14*s} M${x+7*s},${y-7*s} l${-14*s},${14*s} `;
/* معبد صغير: x المنتصف، y القاعدة */
const TEMPLE=(x,y,s=1)=>`M${x-50*s},${y-54*s} h${100*s} v${10*s} h${-100*s} Z M${x-34*s},${y-44*s} V${y} M${x-11*s},${y-44*s} V${y} M${x+11*s},${y-44*s} V${y} M${x+34*s},${y-44*s} V${y} M${x-54*s},${y} h${108*s} `;
const WHEAT=(x,y,s=1)=>`M${x},${y} V${y-56*s} `+[0,1,2,3].map(i=>`M${x},${F(y-(22+i*10)*s)} q${-9*s},${-3*s} ${-8*s},${-13*s} M${x},${F(y-(22+i*10)*s)} q${9*s},${-3*s} ${8*s},${-13*s} `).join('');
/* التاج المزدوج الصغير (نفس رسمة «مركزية» في A1.1): x المنتصف، y القاعدة */
const PSCH=(x,y,s=1)=>`M${F(x-22*s)},${y} V${F(y-30*s)} Q${F(x-7*s)},${F(y-52*s)} ${F(x+8*s)},${F(y-30*s)} V${y} Z M${F(x+8*s)},${y} H${F(x+30*s)} L${F(x+36*s)},${F(y-40*s)} L${F(x+20*s)},${F(y-14*s)} `;
const SHD=(x,y,s=1)=>`M${F(x-12*s)},${F(y-16*s)} h${24*s} v${12*s} q0,${14*s} ${-12*s},${20*s} q${-12*s},${-6*s} ${-12*s},${-20*s} Z `;
const DROP=(x,y,s=1)=>`M${x},${F(y-13*s)} q${9*s},${11*s} ${9*s},${17*s} a${9*s},${9*s} 0 1,1 ${-18*s},0 q0,${-6*s} ${9*s},${-17*s} Z `;
const PIN=(x,y,s=1)=>`M${x},${y} q${-13*s},${-18*s} ${-13*s},${-28*s} a${13*s},${13*s} 0 1,1 ${26*s},0 q0,${10*s} ${-13*s},${28*s} Z `;
const SAIL=(x,y,s=1)=>`M${F(x-24*s)},${y} h${48*s} l${-9*s},${11*s} h${-30*s} Z M${x},${y} V${F(y-38*s)} l${20*s},${30*s} h${-20*s} `;
const PLANT=(x,y,s=1)=>`M${x},${y} V${F(y-60*s)} `+[[-16,-14],[-9,-21],[0,-24],[9,-21],[16,-14]].map(([a,b])=>`M${x},${F(y-60*s)} l${a*s},${b*s} `).join('');
const SCROLL=(x,y,w,h)=>`M${x},${y} H${x+w} V${y+h} H${x} Z M${x-7},${y-5} H${x+w+7} M${x-7},${y+h+5} H${x+w+7} `;
const FPR=(x,y,s=1)=>[6,13,20,27].map((r,i)=>`M${F(x-r*s)},${F(y+(6+i*5)*s)} V${y} a${r*s},${r*s} 0 0,1 ${2*r*s},0 V${F(y+(14-i*2)*s)} `).join('');
const GEAR=(x,y,r)=>CI(x,y,r)+CI(x,y,r*.35)+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `M${F(x+r*Math.cos(a))},${F(y+r*Math.sin(a))} L${F(x+r*1.4*Math.cos(a))},${F(y+r*1.4*Math.sin(a))} `}).join('');
const STAR=(x,y,r)=>[0,1,2,3,4,5,6,7,8,9].map(i=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.42:r;return (i?'L':'M')+F(x+q*Math.cos(a))+','+F(y+q*Math.sin(a))}).join(' ')+' Z ';
const DUNE=(x,y,n,w)=>`M${x},${y} `+Array(n).fill(`q${w*.5},${-w*.45} ${w},0`).join(' ')+' ';
const TREE=(x,y,s=1)=>`M${x},${y} V${F(y-34*s)} `+EL(x,F(y-52*s),22*s,20*s);
const BUBBLE=(o,x,y,w,h)=>P(o,RC(x,y,w,h),GD,2,.6,BUB);
const chime=o=>SFX.push({t:T0+o*OS,k:'chime'});
/* التاج المزدوج (أحمر + أبيض) بقطعتين: x المنتصف، y القاعدة */
function CRW(o,x,y,s=1,d=.5){P(o,`M${F(x-23*s)},${y} L${F(x-25*s)},${F(y-24*s)} H${F(x+13*s)} L${F(x+21*s)},${F(y-62*s)} L${F(x+27*s)},${F(y-62*s)} L${F(x+25*s)},${y} Z`,'#B3261E',3,d,'#E58A7F');
 P(o+d*.6,`M${F(x-17*s)},${F(y-24*s)} Q${F(x-20*s)},${F(y-52*s)} ${F(x-6*s)},${F(y-72*s)} Q${F(x+7*s)},${F(y-52*s)} ${F(x+5*s)},${F(y-24*s)} Z`,N,3,d,'#fff');
 P(o+d*1.1,`M${F(x+9*s)},${F(y-26*s)} Q${F(x-6*s)},${F(y-46*s)} ${F(x-24*s)},${F(y-38*s)} q${F(-5*s)},${F(4*s)} ${F(-1*s)},${F(8*s)}`,'#B3261E',2.5,d*.6)}
const BLOB=(x,y,w,h)=>`M${x},${F(y+h*.5)} Q${x},${y} ${F(x+w*.4)},${F(y+h*.08)} Q${F(x+w*.8)},${F(y-h*.05)} ${F(x+w)},${F(y+h*.35)} Q${F(x+w*1.02)},${F(y+h*.8)} ${F(x+w*.6)},${F(y+h)} Q${F(x+w*.15)},${F(y+h*1.02)} ${x},${F(y+h*.5)} Z `;
const CAMEL=(x,y,s=1)=>`M${x},${y} q${6*s},${-14*s} ${13*s},${-2*s} q${5*s},${-9*s} ${11*s},0 l${7*s},${-13*s} l${6*s},${2*s} M${x},${y} v${13*s} M${F(x+22*s)},${y} v${13*s} `;
const TAB=(o,x,y,w,t,pg)=>{P(o,RC(x,y,w,40),BRN,3,.5,CREAM);W(o+.2,x+w-12,y+28,t,19,N);if(pg)WC(o+.45,pg,GR)};
/* عيون بترمش: الإزاحة جوّه المسار نفسه (أنيميشن الرمش بيلغي translate) */
const EYES=(o,x1,x2,y,l)=>{P(o,`M${ox+x1},${oy+y} h${l} M${ox+x2},${oy+y} h${l}`,N,5,.2,null,'blink');const it=IT[IT.length-1];it.tx=0;it.ty=0};
const BADGE=(o,x,y,n)=>{P(o,CI(x,y,17),R,3,.3,'#fff');W(o+.1,x,y+9,n,24,R,'middle')};
const GHO='#c9cfd2',PNK='#F8D7D3';
const L=(id,fn)=>line(id,SRC[id]||'',S[id],fn);
/* ألوان القوى: الفرس بنفسجي، الإغريق أزرق، البطالمة بني */
const PT=n=>[...Array(n).keys()];
/* بيت الدرس ١ بأعمدته الأربعة: x,y الركن الأيمن-العلوي للسقف، w العرض، h الارتفاع */
const HB=(x,y,w,h)=>({roof:`M${x-10},${y+60} L${F(x+w/2)},${y} L${x+w+10},${y+60} Z M${x},${y+60} h${w}`,cols:[.1,.37,.63,.9].map(k=>`M${F(x+w*k)},${y+60} V${y+h}`),base:`M${x-10},${y+h} h${w+20}`,cx:[.1,.37,.63,.9].map(k=>x+w*k)});
/* رأس لابس: kind c تاج، h خوذة، d إكليل */
const HG=(x,y,h,kind)=>{const r=h*.15;if(kind=='c')return `M${F(x-r)},${F(y+.2*r)} L${F(x-r)},${F(y-.9*r)} L${F(x-.5*r)},${F(y-.2*r)} L${x},${F(y-1.1*r)} L${F(x+.5*r)},${F(y-.2*r)} L${F(x+r)},${F(y-.9*r)} L${F(x+r)},${F(y+.2*r)} Z`;
 if(kind=='h')return `M${F(x-1.15*r)},${F(y+1.1*r)} a${F(1.15*r)},${F(1.2*r)} 0 0,1 ${F(2.3*r)},0 M${x},${F(y-.1*r)} q${F(.5*r)},${F(-.7*r)} ${F(1.1*r)},${F(-.1*r)}`;
 return `M${F(x-1.05*r)},${F(y+.5*r)} q${F(1.05*r)},${F(-.5*r)} ${F(2.1*r)},0 M${F(x-.6*r)},${F(y+.2*r)} l${F(-.4*r)},${F(-.5*r)} M${F(x+.6*r)},${F(y+.2*r)} l${F(.4*r)},${F(-.5*r)}`};
/* شخص حقيقي: رسم تخيّلي + اسم */
function FIG(o,x,y,h,kind,col,name,sz){P(o,MAN(x,y,h),col,3,.6);P(o+.25,HG(x,y,h,kind),col,3,.4,kind=='c'?'#fff':null);
 W(o+.3,x+h*.34,y+h+22,'رسم تخيّلي',15,GR,'middle');if(name)W(o+.3,x+h*.4,y+h+46,name,sz||20,col,'middle')}
/* ميزان: x مركز، y الرافعة، w نص الطول، t ميل (موجب = الشمال أخفض). يرجع المسارات */
const BAL=(x,y,w,t)=>{const lx=x-w,ly=y+t,rx=x+w,ry=y-t,pan=(ex,ey)=>`M${ex},${ey} L${ex-55},${ey+70} M${ex},${ey} L${ex+55},${ey+70} M${ex-62},${ey+70} q62,46 124,0 Z`;
 return {post:`M${x},${y} V${y+210} M${x-56},${y+210} h112 M${x-14},${y-14} L${x},${y} L${x+14},${y-14}`,beam:`M${lx},${ly} L${rx},${ry}`,pl:pan(lx,ly),pr:pan(rx,ry),L:[lx,ly+70],R:[rx,ry+70]}};
/* دلتا: ذروة (x,y) والنهر تحتها، s مقياس */
const DEL=(x,y,s)=>({coast:`M${F(x-95*s)},${F(y-92*s)} Q${F(x-60*s)},${F(y-126*s)} ${F(x-20*s)},${F(y-120*s)} Q${F(x+20*s)},${F(y-114*s)} ${F(x+50*s)},${F(y-124*s)} Q${F(x+80*s)},${F(y-122*s)} ${F(x+100*s)},${F(y-96*s)}`,
 riv:`M${x},${F(y+120*s)} V${y} M${x},${y} L${F(x-90*s)},${F(y-94*s)} M${x},${y} L${F(x-38*s)},${F(y-118*s)} M${x},${y} L${F(x+28*s)},${F(y-118*s)} M${x},${y} L${F(x+98*s)},${F(y-98*s)}`,east:[x+100*s,y-96*s]});
const EYE=(x,y,s=1)=>EL(x,y,22*s,11*s)+CI(x,y,5*s);
const SACK=(x,y,s=1)=>`M${F(x-34*s)},${y} q${F(-24*s)},${F(-36*s)} ${F(8*s)},${F(-60*s)} h${F(52*s)} q${F(32*s)},${F(24*s)} ${F(8*s)},${F(60*s)} Z M${F(x-12*s)},${F(y-60*s)} l${F(-6*s)},${F(-14*s)} h${F(48*s)} l${F(-6*s)},${F(14*s)}`;
const STAIR=(x,y,w,h,n)=>`M${x},${y} `+PT(n).map(i=>`h${-w} v${h} `).join('');
const LIGHT=(x,y,s=1)=>`M${F(x-12*s)},${y} l${F(4*s)},${F(-60*s)} h${F(16*s)} l${F(4*s)},${F(60*s)} Z M${F(x-10*s)},${F(y-60*s)} h${F(20*s)} v${F(-14*s)} h${F(-20*s)} Z M${F(x+14*s)},${F(y-68*s)} l${F(28*s)},${F(-6*s)} M${F(x-14*s)},${F(y-68*s)} l${F(-28*s)},${F(-6*s)}`;
const DOOR=(x,y,w,h)=>`M${x},${y+h} V${y} H${x+w} V${y+h}`;
const PIE=(x,y,r)=>CI(x,y,r)+`M${x},${y} L${x+r},${y} M${x},${y} L${F(x-r*.5)},${F(y-r*.87)} M${x},${y} L${F(x-r*.5)},${F(y+r*.87)}`;
const FIST=(x,y,s=1)=>HAND(x,y,s);
const LINK=(x,y,r)=>EL(x,y,r*1.5,r)+EL(x+r*2.2,y,r*1.5,r);
const crop=(o,t)=>t;
/* WC بفجوة أوسع شوية علشان ما يتلامسوش */
WC=function(o,txt,col,gap){const p=LASTW;IT.push(LASTW={k:'w',t:T0+o*OS,x:p.x,y:p.y,txt,sz:p.sz,col:col||p.col,a:'end',d:Math.min(1.4,.06*txt.length+.3),cx:p.cx,cy:p.cy,af:p,gp:gap==null?p.sz*.5:gap})};
TAB2=(o,x,y,w,t,pg)=>{P(o,RC(x,y,w,40),BRN,3,.5,CREAM);W(o+.2,x+w-12,y+28,t,19,N);if(pg)WC(o+.45,pg,GR,16)};

/* ---------- إضافات L2C ---------- */
const ROM='#B3261E',LRD='#FBE3E0',LYL='#FFF4CC';
const mark=()=>IT.length,OFFS=(a,b,o)=>{for(let i=a;i<b;i++)IT[i].off=T0+o*OS};
function WR(x,y,sz,col,parts){parts.forEach((p,i)=>{const k=p[0],t=typeof k=='number'?k:Array.isArray(k)?at(k[0],k[1]):at(k),c=p[2]||col;if(i==0)W(t,x,y,p[1],sz,c);else WC(t,p[1],c)})}
const RR=(x,y,w,h,r=10)=>`M${x+r},${y} h${w-2*r} q${r},0 ${r},${r} v${h-2*r} q0,${r} ${-r},${r} h${-(w-2*r)} q${-r},0 ${-r},${-r} v${-(h-2*r)} q0,${-r} ${r},${-r} Z `;
const RTEMP=(x,y,s=1)=>TEMPLE(x,y,s)+`M${F(x-56*s)},${F(y-54*s)} L${x},${F(y-84*s)} L${F(x+56*s)},${F(y-54*s)} `;
const CHURCH=(x,y,s=1)=>`M${F(x-28*s)},${y} V${F(y-46*s)} L${x},${F(y-72*s)} L${F(x+28*s)},${F(y-46*s)} V${y} Z M${x},${F(y-72*s)} V${F(y-102*s)} M${F(x-9*s)},${F(y-92*s)} h${F(18*s)} M${F(x-8*s)},${y} v${F(-22*s)} a${F(8*s)},${F(8*s)} 0 0,1 ${F(16*s)},0 v${F(22*s)} `;
const CROSS=(x,y,s=1)=>`M${x},${y} v${F(44*s)} M${F(x-13*s)},${F(y+13*s)} h${F(26*s)} `;
const HEART=(x,y,s=1)=>`M${x},${F(y+12*s)} C${F(x-34*s)},${F(y-16*s)} ${F(x-20*s)},${F(y-40*s)} ${x},${F(y-18*s)} C${F(x+20*s)},${F(y-40*s)} ${F(x+34*s)},${F(y-16*s)} ${x},${F(y+12*s)} Z `;
/* غصن زيتون: يبدأ من x,y ويطلع يمين */
const OLIVE=(x,y,s=1)=>`M${x},${y} Q${F(x+34*s)},${F(y-8*s)} ${F(x+70*s)},${F(y-36*s)} `+[[14,-3],[30,-9],[46,-19],[60,-30]].map(([a,b],i)=>EL(+F(x+a*s),+F(y+(b+(i%2?9:-9))*s),+F(8*s),+F(4.5*s))).join('');
const FLAG=(x,y,s=1)=>`M${x},${y} V${F(y-70*s)} h${F(-46*s)} v${F(28*s)} h${F(46*s)} `;
const BRIDGE=(x,y,w,n)=>{const a=w/n,r=a*.33;return `M${x},${y} h${w} M${x},${y+16} h${w} `+PT(n).map(i=>`M${F(x+i*a+a/2-r)},${y+90} V${F(y+24+r)} a${F(r)},${F(r)} 0 0,1 ${F(2*r)},0 V${y+90} `).join('')};
const STELE=(x,y,w,h)=>`M${x},${y+h} V${y+44} Q${F(x+w/2)},${y-30} ${x+w},${y+44} V${y+h} Z `;
const SILO=(x,y,s=1)=>`M${F(x-24*s)},${y} v${F(-58*s)} q${F(24*s)},${F(-28*s)} ${F(48*s)},0 v${F(58*s)} Z M${F(x-24*s)},${F(y-30*s)} h${F(48*s)} `;
const CRK=(x,y1,y2)=>`M${x},${y1} l7,${F((y2-y1)*.25)} l-12,${F((y2-y1)*.25)} l12,${F((y2-y1)*.25)} l-7,${F((y2-y1)*.25)} `;
const GATE=(x,y,s=1)=>`M${x},${y} v${F(-70*s)} h${F(54*s)} v${F(70*s)} M${F(x+54*s)},${F(y-70*s)} l${F(26*s)},${F(8*s)} v${F(70*s)} l${F(-26*s)},${F(-8*s)} `;
const LOCK=(x,y,s=1)=>RC(+F(x-14*s),y,28*s,22*s)+`M${F(x-9*s)},${y} v${F(-10*s)} a${F(9*s)},${F(9*s)} 0 0,1 ${F(18*s)},0 v${F(10*s)} `;
const FLAME=(x,y,s=1)=>`M${x},${y} q${F(-17*s)},${F(-16*s)} 0,${F(-38*s)} q${F(17*s)},${F(22*s)} 0,${F(38*s)} Z `;
const TORCH=(x,y,s=1)=>`M${x},${y} v${F(-48*s)} M${F(x-10*s)},${F(y-48*s)} l${F(-4*s)},${F(-14*s)} h${F(28*s)} l${F(-4*s)},${F(14*s)} Z `;
const WHEEL=(x,y,r)=>CI(x,y,r)+CI(x,y,+F(r*.2))+[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return `M${F(x+r*.2*Math.cos(a))},${F(y+r*.2*Math.sin(a))} L${F(x+r*Math.cos(a))},${F(y+r*Math.sin(a))} `}).join('');
const SCIS=(x,y,s=1)=>`M${F(x-26*s)},${F(y-26*s)} L${F(x+28*s)},${F(y+28*s)} M${F(x-26*s)},${F(y+26*s)} L${F(x+28*s)},${F(y-28*s)} `+CI(+F(x-32*s),+F(y-32*s),7*s)+CI(+F(x-32*s),+F(y+32*s),7*s);
const PENCIL=(x,y,s=1)=>`M${x},${y} l${F(6*s)},${F(-18*s)} l${F(36*s)},${F(-36*s)} l${F(12*s)},${F(12*s)} l${F(-36*s)},${F(36*s)} Z `;
const GLOBE=(x,y,r)=>CI(x,y,r)+`M${x-r},${y} h${2*r} M${x},${y-r} q${-r*.7},${r} 0,${2*r} M${x},${y-r} q${r*.7},${r} 0,${2*r} `;
const CLASH=(x,y)=>`M${x-18},${y+4} l12,-10 l12,20 l12,-20 `;
const RT=(x,y,a)=>(px,py)=>[Math.round(x+px*Math.cos(a)-py*Math.sin(a)),Math.round(y+px*Math.sin(a)+py*Math.cos(a))].join(',');
/* سيف (نفس موتيف كارت ١ في L2A) */
const SWB=(x,y,len,deg,side)=>{const r=RT(x,y,deg*Math.PI/180);const e=side>0?[[0,14],[len*.86,16],[len,0]]:[[0,-14],[len*.86,-16],[len,0]];return 'M'+r(...e[0])+' L'+r(...e[1])+' L'+r(...e[2])+' '};
const SWH=(x,y,len,deg)=>{const r=RT(x,y,deg*Math.PI/180);return 'M'+r(0,0)+' L'+r(len,0)+' M'+r(0,-24)+' L'+r(0,24)+' M'+r(0,0)+' L'+r(-34,0)+' '+CI(...r(-42,0).split(',').map(Number),8)};
const CARDT=(o,t)=>{CARD(o,16,78,1034,450,G);W(o+.15,1030,110,t,22,G)};
const Z=(t,x,y,w,d)=>camTo(t,ox+x,oy+y,w,w*9/16,d||.9);
const DIG=(o,xs,y,t,sz,col)=>t.split('').forEach((c,i)=>W(o[i]!=null?o[i]:o[o.length-1],xs[i],y,c,sz,col,'middle'));

/* ---------- إضافات L3B ---------- */
const LBL='#E3F0FA',LPU='#F1E6F7';
const Zm=(o,x,y,w,d)=>camTo(o*OS,ox+x,oy+y,w,w*9/16,d||.9);
/* فقاعة «بالبلدي»: ترسم الإطار وتكتب «بالبلدي:» وبعدها كمّل بـ WC */
const BB=(o,x,y,w,h,sz)=>{BUBBLE(o,x,y,w,h);W(o+.05,x+w-10,y+(sz||18)+11,'بالبلدي:',sz||18,GD)};
const TICKP=(o,x,y,s)=>P(o,TICK(x,y,s||1.6),G,6,.3);
/* عمامة فوق راس MAN(x,y,h) */
const TURB=(x,y,h)=>{const r=h*.15;return `M${F(x-1.3*r)},${F(y+.55*r)} Q${x},${F(y-1.5*r)} ${F(x+1.3*r)},${F(y+.55*r)} Q${x},${F(y-.1*r)} ${F(x-1.3*r)},${F(y+.55*r)} Z `};
/* شخص بعمامة (عام أو باسم) + «رسم تخيّلي» */
function TMAN(o,x,y,h,col,lab,name,sz){P(o,MAN(x,y,h),col,3,.5);P(o+.15,TURB(x,y,h),col,3,.3,'#fff');if(lab)W(o+.25,x,y+h+20,'رسم تخيّلي',14,GR,'middle');if(name)W(o+.3,x,y+h+44,name,sz||20,col,'middle')}
/* شخص قاعد: x المنتصف، y أعلى الراس */
const SIT=(x,y,h)=>{const r=h*.15;return CI(x,+F(y+r),+F(r))+`M${x},${F(y+2*r)} V${F(y+h*.6)} M${F(x-h*.2)},${F(y+h*.5)} L${x},${F(y+h*.38)} L${F(x+h*.2)},${F(y+h*.5)} M${F(x-h*.3)},${F(y+h*.76)} Q${x},${F(y+h*.5)} ${F(x+h*.3)},${F(y+h*.76)} Z `};
const BALS=(x,y,s=1)=>`M${x},${y} V${F(y+44*s)} M${F(x-16*s)},${F(y+44*s)} h${F(32*s)} M${F(x-30*s)},${F(y+6*s)} H${F(x+30*s)} M${F(x-30*s)},${F(y+6*s)} l${F(-11*s)},${F(22*s)} h${F(22*s)} Z M${F(x+30*s)},${F(y+6*s)} l${F(-11*s)},${F(22*s)} h${F(22*s)} Z `;
const TABLET=(x,y,s=1)=>RC(+F(x-17*s),y,+F(34*s),+F(44*s))+`M${F(x-6*s)},${y} v${F(-9*s)} h${F(12*s)} v${F(9*s)} M${F(x-10*s)},${F(y+13*s)} h${F(20*s)} M${F(x-10*s)},${F(y+23*s)} h${F(20*s)} M${F(x-10*s)},${F(y+33*s)} h${F(12*s)} `;
/* منبر: x الطرف اليمين للسلم، y الأرض */
const MINBAR=(x,y,s=1)=>`M${x},${y} h${F(-18*s)} v${F(-13*s)} h${F(-18*s)} v${F(-13*s)} h${F(-18*s)} v${F(-13*s)} h${F(-22*s)} V${y} Z M${F(x-76*s)},${F(y-39*s)} v${F(-34*s)} l${F(11*s)},${F(-12*s)} l${F(11*s)},${F(12*s)} v${F(34*s)} `;
const IDC=(x,y,w,h)=>RR(x,y,w,h,8)+CI(+F(x+w*.78),+F(y+h*.38),+F(h*.17))+`M${F(x+w*.66)},${F(y+h*.8)} q${F(w*.12)},${F(-h*.3)} ${F(w*.24)},0 M${F(x+w*.1)},${F(y+h*.3)} h${F(w*.4)} M${F(x+w*.1)},${F(y+h*.52)} h${F(w*.4)} M${F(x+w*.1)},${F(y+h*.74)} h${F(w*.25)} `;
const NAIL=(x,y,s=1)=>`M${F(x-9*s)},${y} h${F(18*s)} M${x},${y} v${F(22*s)} `;
/* قاعدة حجر: x,y الركن العلوي الشمال، w العرض العلوي */
const STONE=(x,y,w,h)=>`M${x},${y} h${w} l16,${h} h${-(w+32)} Z `;
/* مبنى بقبة ومدنة: x المنتصف، y القاعدة */
const MOSQ=(x,y,s=1)=>`M${F(x-46*s)},${y} V${F(y-36*s)} H${F(x+34*s)} V${y} Z M${F(x-28*s)},${F(y-36*s)} a${F(22*s)},${F(22*s)} 0 0,1 ${F(44*s)},0 M${F(x-6*s)},${F(y-58*s)} v${F(-10*s)} M${F(x-12*s)},${y} v${F(-16*s)} a${F(6*s)},${F(6*s)} 0 0,1 ${F(12*s)},0 v${F(16*s)} M${F(x+40*s)},${y} V${F(y-74*s)} l${F(7*s)},${F(-12*s)} l${F(7*s)},${F(12*s)} V${y} M${F(x+36*s)},${F(y-52*s)} h${F(22*s)} `;
/* مدنة طويلة: x المنتصف، y القاعدة */
const MINA=(x,y,s=1)=>`M${F(x-11*s)},${y} V${F(y-104*s)} h${F(22*s)} V${y} M${F(x-17*s)},${F(y-104*s)} h${F(34*s)} M${F(x-17*s)},${F(y-62*s)} h${F(34*s)} M${F(x-7*s)},${F(y-104*s)} V${F(y-128*s)} q${F(7*s)},${F(-18*s)} ${F(14*s)},0 V${F(y-104*s)} M${x},${F(y-142*s)} v${F(-12*s)} `;
/* صف بواكي: x الطرف الشمال، y القاعدة، w عرض الباكية، h الارتفاع، n العدد */
const ARCS=(x,y,w,h,n)=>PT(n).map(i=>`M${x+i*w},${y} V${F(y-h+w*.5)} a${F(w*.5)},${F(w*.5)} 0 0,1 ${w},0 `).join('')+`M${x+n*w},${y-h+w*.5} V${y} `;
/* مسجد عمرو (تخيّلي): ساحة وبواكي بسيطة. x الطرف الشمال، y القاعدة، w العرض */
const AMR=(x,y,w,h)=>`M${x},${y} h${w} M${x-8},${y-h} h${w+16} M${x-8},${F(y-h-12)} h${w+16} M${x-8},${F(y-h-12)} v12 M${x+w+8},${F(y-h-12)} v12 `+ARCS(x,y,w/4,h,4);
/* الأزهر (تخيّلي): صحن ببواكي + مدنة + قبة */
const AZH=(x,y,w,h)=>`M${x},${y} h${w} M${x-6},${y-h} h${w+12} `+ARCS(x,y,w/3,h,3)+`M${F(x+w*.3)},${y-h} a${F(w*.14)},${F(w*.14)} 0 0,1 ${F(w*.28)},0 `;
const SPROUT=(x,y,s=1)=>EL(x,y,+F(9*s),+F(6*s))+`M${x},${F(y-6*s)} q${F(-3*s)},${F(-18*s)} 0,${F(-34*s)} M${x},${F(y-26*s)} q${F(-16*s)},${F(-2*s)} ${F(-18*s)},${F(-16*s)} q${F(14*s)},0 ${F(18*s)},${F(16*s)} M${x},${F(y-34*s)} q${F(16*s)},${F(-2*s)} ${F(18*s)},${F(-16*s)} q${F(-14*s)},0 ${F(-18*s)},${F(16*s)} `;
const RAYS=(x,y,r1,r2,n,a0=0,a1=Math.PI*2)=>PT(n).map(i=>{const a=a0+(a1-a0)*i/(a1-a0>6?n:n-1);return `M${F(x+r1*Math.cos(a))},${F(y+r1*Math.sin(a))} L${F(x+r2*Math.cos(a))},${F(y+r2*Math.sin(a))} `}).join('');
const ARC=(x,y,r,a0,a1)=>`M${F(x+r*Math.cos(a0))},${F(y+r*Math.sin(a0))} A${r},${r} 0 0,1 ${F(x+r*Math.cos(a1))},${F(y+r*Math.sin(a1))} `;
const FUNNEL=(x,y,s=1)=>`M${F(x-80*s)},${y} H${F(x+80*s)} L${F(x+16*s)},${F(y+70*s)} V${F(y+112*s)} H${F(x-16*s)} V${F(y+70*s)} Z `;
const MAGNET=(x,y,s=1)=>`M${F(x-34*s)},${y} V${F(y-34*s)} a${F(34*s)},${F(34*s)} 0 0,1 ${F(68*s)},0 V${y} h${F(-22*s)} V${F(y-34*s)} a${F(12*s)},${F(12*s)} 0 0,0 ${F(-24*s)},0 V${y} Z M${F(x-34*s)},${F(y-14*s)} h${F(22*s)} M${F(x+12*s)},${F(y-14*s)} h${F(22*s)} `;
/* مدينة بسور: x المنتصف، y القاعدة، w نص العرض، n بيوت */
const WALL=(x,y,w,h=30)=>{let d=`M${x-w},${y} V${y-h} `;const n=Math.round(w/11);for(let i=0;i<n;i++)d+=`v-8 h${F(w/n)} v8 h${F(w/n)} `;return d+`V${y} Z M${x-10},${y} v-14 a10,10 0 0,1 20,0 v14 `};
const ROOFS=(x,y,w,k)=>PT(k).map(i=>{const hx=x-w+ (i+.5)*2*w/k;return i%2?`M${F(hx-13)},${y} v-16 a13,13 0 0,1 26,0 v16 `:`M${F(hx-13)},${y} v-14 l13,-11 l13,11 v14 `}).join('');
const TOWER=(x,y,s=1)=>`M${F(x-14*s)},${y} V${F(y-50*s)} h${F(-5*s)} v${F(-13*s)} h${F(8*s)} v${F(6*s)} h${F(7*s)} v${F(-6*s)} h${F(8*s)} v${F(6*s)} h${F(7*s)} v${F(-6*s)} h${F(8*s)} v${F(13*s)} h${F(-5*s)} V${y} Z `;
const SHOP=(x,y,s=1)=>`M${F(x-22*s)},${y} V${F(y-30*s)} h${F(44*s)} V${y} Z M${F(x-28*s)},${F(y-30*s)} l${F(8*s)},${F(-12*s)} h${F(40*s)} l${F(8*s)},${F(12*s)} Z `;
/* علم بشريط (تبعية) أو من غيره */
const STRIPE=(x,y,s=1)=>`M${x},${F(y-56*s)} h${F(-46*s)} `;
const LENS=(x,y,r)=>CI(x,y,r)+`M${F(x+r*.7)},${F(y+r*.7)} l${F(r*.9)},${F(r*.9)} `;
const NOTEB=(x,y,s=1)=>RC(+F(x-17*s),+F(y-22*s),+F(34*s),+F(44*s))+`M${F(x-9*s)},${F(y-10*s)} h${F(18*s)} M${F(x-9*s)},${y} h${F(18*s)} M${F(x-9*s)},${F(y+10*s)} h${F(12*s)} M${F(x+11*s)},${F(y-22*s)} v${F(44*s)} `;
const STAMP=(x,y,s=1)=>`M${F(x-13*s)},${y} h${F(26*s)} v${F(-8*s)} h${F(-26*s)} Z M${F(x-5*s)},${F(y-8*s)} v${F(-12*s)} h${F(10*s)} v${F(12*s)} `+CI(x,+F(y-27*s),+F(7*s));
const OBOOK=(x,y,s=1)=>`M${x},${y} q${F(-18*s)},${F(-10*s)} ${F(-34*s)},0 v${F(30*s)} q${F(16*s)},${F(-10*s)} ${F(34*s)},0 q${F(18*s)},${F(-10*s)} ${F(34*s)},0 v${F(-30*s)} q${F(-16*s)},${F(-10*s)} ${F(-34*s)},0 v${F(30*s)} `;
/* كتاب واقف على رف: x الطرف الشمال، y الرف */
const SPINE=(x,y,w,h)=>RC(x,y-h,w,h)+`M${x},${F(y-h*.82)} h${w} M${x},${F(y-h*.16)} h${w} `;
const SCHOOL=(x,y,s=1)=>`M${F(x-60*s)},${y} V${F(y-70*s)} H${F(x+60*s)} V${y} Z M${F(x-68*s)},${F(y-70*s)} L${x},${F(y-104*s)} L${F(x+68*s)},${F(y-70*s)} M${F(x-12*s)},${y} v${F(-30*s)} h${F(24*s)} v${F(30*s)} M${F(x-44*s)},${F(y-54*s)} h${F(20*s)} v${F(18*s)} h${F(-20*s)} Z M${F(x+24*s)},${F(y-54*s)} h${F(20*s)} v${F(18*s)} h${F(-20*s)} Z M${x},${F(y-104*s)} v${F(-26*s)} h${F(-20*s)} v${F(12*s)} h${F(20*s)} `;
const DSH=(x1,y1,x2,y2,n)=>PT(n).map(i=>`M${F(x1+(x2-x1)*i/n)},${F(y1+(y2-y1)*i/n)} L${F(x1+(x2-x1)*(i+.55)/n)},${F(y1+(y2-y1)*(i+.55)/n)} `).join('');
const PLUS=(x,y,s)=>`M${x-s},${y} h${2*s} M${x},${y-s} v${2*s} `;
const BOLT=(x,y,s=1)=>`M${x},${y} l${F(-12*s)},${F(22*s)} h${F(12*s)} l${F(-8*s)},${F(22*s)} `;
const PALMF=(x,t,b)=>RR(x-28,t,56,b-t+16,24);
const TABLE=(x,y,w)=>`M${x},${y} h${w} M${x+14},${y} v46 M${x+w-14},${y} v46 `;
const CAL=(x,y,s=1)=>RC(x,y,+F(70*s),+F(64*s))+`M${x},${F(y+16*s)} h${F(70*s)} M${F(x+16*s)},${F(y-7*s)} v${F(14*s)} M${F(x+54*s)},${F(y-7*s)} v${F(14*s)} `;
const CARDN=(o,n)=>{CARD(o,16,78,1034,450,G);W(o+.1,1030,112,'احفظ دي '+n,24,G)};
const QK=(o,x,y,d)=>Q(o,x,y,d);
/* عدّاد الوقفة بيختفي أول ما الوقفة تخلص */
function CDR2(o,x,y,r,n){const a=IT.length;CDR(o,x,y,r,n);for(let i=a;i<IT.length;i++)IT[i].off=T0+o*OS+n+.15}
const QM=(x,y,s=1)=>`M${F(x-10*s)},${F(y-14*s)} q${F(2*s)},${F(-16*s)} ${F(14*s)},${F(-14*s)} q${F(14*s)},${F(4*s)} ${F(4*s)},${F(20*s)} q${F(-6*s)},${F(6*s)} ${F(-6*s)},${F(14*s)} M${F(x+2*s)},${F(y+18*s)} v${F(3*s)} `;
const POLYD=(pts,n)=>pts.slice(1).map((p,i)=>DSH(pts[i][0],pts[i][1],p[0],p[1],n)).join('');

/* ---------- من L3A ---------- */
/* سلّم طالع لليمين: يبدأ من تحت الشمال (x,y) */
const STUP=(x,y,w,h,n)=>`M${x},${y} `+PT(n).map(()=>`h${w} v${-h} `).join('');
const TENT=(x,y,s=1)=>`M${F(x-28*s)},${y} L${x},${F(y-42*s)} L${F(x+28*s)},${y} Z M${x},${F(y-42*s)} v${F(-10*s)} M${x},${y} L${F(x-5*s)},${F(y-20*s)} `;
/* بوابة بعقد: x المنتصف، y القاعدة */
const ARCH=(x,y,w,h)=>`M${x-w/2-16},${y} V${y-h-18} H${x+w/2+16} V${y} M${x-w/2},${y} V${F(y-h*.55)} Q${x-w/2},${y-h} ${x},${y-h} Q${x+w/2},${y-h} ${x+w/2},${F(y-h*.55)} V${y} `;
const CROWN=(x,y,s=1)=>`M${F(x-60*s)},${y} L${F(x-72*s)},${F(y-62*s)} L${F(x-36*s)},${F(y-30*s)} L${x},${F(y-80*s)} L${F(x+36*s)},${F(y-30*s)} L${F(x+72*s)},${F(y-62*s)} L${F(x+60*s)},${y} Z `;
const CHR=(x,y,s=1)=>`M${x},${y} V${F(y-78*s)} M${x},${F(y-38*s)} H${F(x+46*s)} V${y} `;
const BULB=(x,y,s=1)=>CI(x,y,+F(14*s))+`M${F(x-6*s)},${F(y+15*s)} h${F(12*s)} M${F(x-4*s)},${F(y+21*s)} h${F(8*s)} `;
const NOTE=(x,y,w,h)=>RC(x,y,w,h)+`M${x+8},${F(y+h*.3)} h${w-16} M${x+8},${F(y+h*.55)} h${w-16} M${x+8},${F(y+h*.8)} h${F((w-16)*.6)} `;
const DESK=(x,y,w)=>`M${x},${y} h${w} M${x+12},${y} v40 M${x+w-12},${y} v40 `;
const WAVY=(x1,y,x2,a=8)=>{const n=Math.max(2,Math.round(Math.abs(x2-x1)/40)),w=(x2-x1)/n;return `M${x1},${y} q${F(w/2)},${-a} ${F(w)},0 `+PT(n-1).map(()=>`t${F(w)},0 `).join('')};
const COMP=(x,y,r)=>CI(x,y,r)+`M${x},${F(y-r*.7)} L${F(x+r*.25)},${y} L${x},${F(y+r*.7)} L${F(x-r*.25)},${y} Z `;
const DOME=(x,y,s=1)=>`M${F(x-34*s)},${y} V${F(y-34*s)} H${F(x+34*s)} V${y} Z M${F(x-22*s)},${F(y-34*s)} a${F(22*s)},${F(22*s)} 0 0,1 ${F(44*s)},0 M${x},${F(y-56*s)} v${F(-10*s)} M${F(x+34*s)},${y} V${F(y-70*s)} l${F(8*s)},${F(-12*s)} l${F(8*s)},${F(12*s)} V${y} `;
const DASH=(x1,y,x2,n)=>{const w=(x2-x1)/(2*n-1);return PT(n).map(i=>`M${F(x1+2*i*w)},${y} h${F(w)} `).join('')};
const PEARL=(x,y,r)=>CI(x,y,r)+`M${F(x-r*.45)},${F(y-r*.25)} q${F(r*.2)},${F(-r*.35)} ${F(r*.5)},${F(-r*.3)} `;
const CARDX=(o,x,y,w,h,n)=>{CARD(o,x,y,w,h,G);W(o+.15,x+w-16,y+34,'احفظ دي '+n,22,G)};
const BUBB=(o,x,y,w,h)=>{BUBBLE(o,x,y,w,h||46);W(o+.1,x+w-12,y+(h||46)-15,'بالبلدي:',18,GD)};
/* راية بشريط: السارية عند x، القاعدة y */
const RIB=(x,y,s,x2,y2)=>`M${x},${F(y-70*s)} Q${F((x+x2)/2)},${F(Math.min(y-70*s,y2)-26)} ${x2},${y2} `;
/* إيدين بيسلّموا: x,y المنتصف — يرجع [يمين، شمال، القبضة] */
const SHK=(x,y,s=1)=>[`M${F(x+70*s)},${F(y+14*s)} L${F(x+10*s)},${y}`,`M${F(x-70*s)},${F(y+14*s)} L${F(x-10*s)},${y}`,EL(x,y,+F(15*s),+F(11*s))];
/* عالِم بعمامة: رسم تخيّلي + اسم (x المنتصف) */
const DAD=(o,x,y,sz,col)=>W(o,x,y,'ض',sz,col||G,'middle');
/* شخبطة حروف غريبة عامّة */
const SCR=(x,y,n,a=9)=>`M${x},${y} `+PT(n).map(i=>`l6,${i%2?a:-a} `).join('');

/* ---------- إضافات L3C ---------- */
const ORG='#D9822B',LOR='#FDEBD3',GLS='#7FB8D6';
/* مقياس النيل: عمود مدرّج واقف في الميّه. x المنتصف، y القاعدة، h الطول */
const NILOM=(x,y,h)=>RC(x-14,y-h,28,h)+PT(Math.floor(h/22)).map(i=>`M${x-14},${y-14-i*22} h${i%2?9:16} `).join('')+`M${x-22},${y-h} h44 `;
/* مؤشر بنزين: x,y المركز (نص دايرة فوق) */
const GAUGE=(x,y,r)=>ARC(x,y,r,Math.PI,2*Math.PI)+`M${x-r},${y} H${x+r} `+RAYS(x,y,r*.78,r,5,Math.PI,2*Math.PI);
const NEEDLE=(x,y,r,a)=>`M${x},${y} L${F(x+r*.8*Math.cos(a))},${F(y+r*.8*Math.sin(a))} `+CI(x,y,5);
const CAR=(x,y,s=1)=>`M${F(x-50*s)},${y} v${F(-18*s)} l${F(16*s)},${F(-20*s)} h${F(58*s)} l${F(16*s)},${F(20*s)} h${F(10*s)} v${F(18*s)} Z `+CI(+F(x-28*s),y,+F(10*s))+CI(+F(x+30*s),y,+F(10*s));
/* ساقية: عجلة وعليها قواديس */
const SAQ=(x,y,r)=>WHEEL(x,y,r)+PT(8).map(i=>{const a=i*Math.PI/4;return RC(+F(x+r*Math.cos(a)-6),+F(y+r*Math.sin(a)-6),12,12)}).join('');
/* نول: x,y الركن الشمال فوق */
const LOOM=(x,y,w,h)=>`M${x},${y+h} V${y} M${x+w},${y+h} V${y} M${x-10},${y} h${w+20} M${x-10},${F(y+h*.72)} h${w+20} `+PT(6).map(i=>`M${F(x+w*(i+.5)/6)},${y} V${F(y+h*.72)} `).join('');
const CLOTH=(x,y,w,h)=>RC(x+6,F(y+h*.42),w-12,F(h*.3))+`M${x+6},${F(y+h*.57)} h${w-12} `;
/* حزمة كتان: سيقان رفيعة مربوطة. x المنتصف، y القاعدة */
const FLAX=(x,y,s=1)=>[-10,-4,3,10].map(d=>`M${F(x+d*.4*s)},${y} Q${F(x+d*.2*s)},${F(y-30*s)} ${F(x+d*1.3*s)},${F(y-62*s)} `).join('')+`M${F(x-9*s)},${F(y-16*s)} h${F(18*s)} `;
const FLXF=(x,y,s=1)=>[-10,-4,3,10].map(d=>CI(+F(x+d*1.3*s),+F(y-66*s),+F(4*s))).join('');
const CANE=(x,y,h)=>`M${x},${y} V${y-h} `+PT(4).map(i=>`M${x-6},${F(y-h*(i+1)/5)} h12 `).join('')+`M${x},${y-h} q16,-10 24,-2 M${x},${y-h} q-16,-12 -22,-4 `;
const PRESS=(x,y,s=1)=>CI(+F(x-17*s),y,+F(16*s))+CI(+F(x+17*s),y,+F(16*s))+`M${F(x-42*s)},${F(y+26*s)} h${F(84*s)} M${F(x-36*s)},${F(y+26*s)} v${F(-24*s)} M${F(x+36*s)},${F(y+26*s)} v${F(-24*s)} `;
const CONE=(x,y,s=1)=>`M${F(x-18*s)},${y} L${x},${F(y-46*s)} L${F(x+18*s)},${y} Z `;
const VASE=(x,y,s=1)=>`M${F(x-6*s)},${F(y-44*s)} h${F(12*s)} M${F(x-6*s)},${F(y-44*s)} q${F(-18*s)},${F(20*s)} ${F(-10*s)},${F(36*s)} q${F(4*s)},${F(8*s)} ${F(16*s)},${F(8*s)} q${F(12*s)},0 ${F(16*s)},${F(-8*s)} q${F(8*s)},${F(-16*s)} ${F(-10*s)},${F(-36*s)} `;
const FLASK=(x,y,r)=>CI(x,y,r)+`M${x+r*.4},${y-r*.9} l${r*.9},${-r*.5} M${x-r*.1},${y-r} l${r*.9},${-r*.5} `;
const SHIRT=(x,y,s=1)=>`M${F(x-14*s)},${F(y-30*s)} l${F(-16*s)},${F(10*s)} l${F(6*s)},${F(12*s)} l${F(8*s)},${F(-4*s)} V${y} h${F(32*s)} V${F(y-12*s)} l${F(8*s)},${F(4*s)} l${F(6*s)},${F(-12*s)} l${F(-16*s)},${F(-10*s)} q${F(-14*s)},${F(10*s)} ${F(-28*s)},0 Z `;
/* ميناء: رصيف بخوازيق. x الطرف الشمال، y سطح الرصيف */
const PIER=(x,y,w)=>RC(x,y,w,12)+PT(Math.max(2,Math.round(w/30))).map(i=>`M${x+10+i*30},${y+12} v22 `).join('');
const COIN=(x,y,r)=>CI(x,y,r)+CI(x,y,+F(r*.62));
const SAFE=(x,y,s=1)=>RC(+F(x-30*s),+F(y-56*s),+F(60*s),+F(50*s))+CI(x,+F(y-31*s),+F(10*s))+`M${F(x+10*s)},${F(y-31*s)} h${F(8*s)} M${F(x-24*s)},${F(y-6*s)} v${F(6*s)} M${F(x+24*s)},${F(y-6*s)} v${F(6*s)} `;
const FOLDER=(x,y,w,h)=>`M${x},${y} h${w} v${h} h${-w} Z M${x},${y} l14,-16 h70 l12,16 `;
const MUSC=(x,y,s=1)=>`M${x},${y} v${F(-22*s)} q${F(2*s)},${F(-20*s)} ${F(22*s)},${F(-30*s)} l${F(4*s)},${F(-18*s)} q${F(12*s)},${F(-4*s)} ${F(16*s)},${F(6*s)} l${F(-6*s)},${F(16*s)} q${F(26*s)},${F(2*s)} ${F(28*s)},${F(26*s)} q${F(2*s)},${F(20*s)} ${F(-20*s)},${F(22*s)} Z `;
const BREAD=(x,y,s=1)=>EL(x,y,+F(26*s),+F(13*s))+`M${F(x-10*s)},${F(y-8*s)} l${F(6*s)},${F(10*s)} M${F(x+2*s)},${F(y-10*s)} l${F(6*s)},${F(10*s)} `;
/* ميدان بتلات شوارع: يرجع {d, e:[نهايات]} */
const PLAZA=(x,y,r,ends)=>{let d=CI(x,y,r);ends.forEach(([ex,ey])=>{const a=Math.atan2(ey-y,ex-x),nx=-Math.sin(a)*14,ny=Math.cos(a)*14,sx=x+r*Math.cos(a),sy=y+r*Math.sin(a);d+=`M${F(sx+nx)},${F(sy+ny)} L${F(ex+nx)},${F(ey+ny)} M${F(sx-nx)},${F(sy-ny)} L${F(ex-nx)},${F(ey-ny)} `});return d};
/* سطر اختيار فاضي: شارة حرف + خط رمادي */
const OPT=(o,x,y,l,w)=>{BADGE(o,x,y,l);P(o+.05,`M${x-28},${y+6} H${x-28-w}`,GHO,3,.3)};
const RING=(x,y,a,b)=>EL(x,y,a,b);
/* كارت صغير مقلوب/مرجع: إطار + شارة رقم */
const MINI=(o,x,y,w,h,n)=>{P(o,RC(x,y,w,h),G,3,.4,'#fff');BADGE(o+.1,x+w-6,y+6,n)};
const SCH=(x,y,s=1)=>`M${F(x-40*s)},${y} V${F(y-50*s)} H${F(x+40*s)} V${y} Z M${F(x-8*s)},${y} v${F(-20*s)} h${F(16*s)} v${F(20*s)} M${F(x-28*s)},${F(y-38*s)} h${F(14*s)} v${F(12*s)} h${F(-14*s)} Z M${F(x+14*s)},${F(y-38*s)} h${F(14*s)} v${F(12*s)} h${F(-14*s)} Z M${x},${F(y-50*s)} v${F(-22*s)} h${F(-16*s)} v${F(10*s)} h${F(16*s)} `;

/* ---------- إضافات L4B ---------- */
const FRN='#3E5BA9',LFR='#E4E9F7',GOLD='#E0A800',CTN='#FFFFFF';
/* كتابة نص منطوق كلمة بكلمة: كل كلمة بتظهر لحظة نطقها (بيدوّر على العبارة في السطر الحالي) */
const NRM=s=>s.replace(/[«»،.:؛؟!()"]/g,'');
function FIND(text,n){const ws=text.split(/\s+/).map(NRM).filter(Boolean);const tk=CUR.filter(k=>!k.p);let c=0;
 for(let i=0;i+ws.length<=tk.length;i++){let ok=true;for(let j=0;j<ws.length;j++)if(NRM(tk[i+j].w)!==ws[j]){ok=false;break}
  if(ok){if(c==(n||0))return tk.slice(i,i+ws.length).map(k=>k.s/OS);c++}}
 throw new Error('FIND: «'+text+'» مش في السطر: '+CUR.map(k=>k.w).join(' '))}
/* SAYW(x,y,sz,col,text,{w,lh,n,hl,cont,dt}) يرجع y بتاع آخر سطر */
function SAYW(x,y,sz,col,text,o={}){const ts=FIND(text,o.n),ws=text.split(/\s+/).filter(w=>NRM(w));const mw=o.w||960,lh=o.lh||Math.round(sz*1.45),hl=o.hl||{};
 let cw=o.cont?(o.cw||0):0,first=!o.cont,yy=y;
 ws.forEach((w,i)=>{const ew=(NRM(w).length+(w.length-NRM(w).length)*.6)*sz*.48+sz*.5;const c=hl[NRM(w)]||hl[w]||col;const t=ts[i]+(o.dt||0);
  if(!first&&cw+ew>mw){yy+=lh;cw=0;first=true}
  const wd=w.replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);if(first){W(t,x,yy,wd,sz,c);first=false}else WC(t,wd,c);cw+=ew});return yy}
/* فقاعة «بالبلدي» بنصها المنطوق كامل: الفقاعة بتترسم على «بالبلدي» رقم n */
function BBS(x,y,w,sz,text,n,o={}){const t0=at('بالبلدي',n||0);const lh=Math.round(sz*1.42);
 const lines=EST(text,sz,w-24,sz*.45*8+sz*.5);const h=lines*lh+16;BUBBLE(t0-.05,x,y,w,h);W(t0,x+w-12,y+sz+6,'بالبلدي:',sz,GD);
 SAYW(x+w-12,y+sz+6,sz,N,text,Object.assign({w:w-24,lh,cont:true,cw:sz*.45*8+sz*.5},o));return y+h}
/* فقاعة من غير «بالبلدي» */
function BBN(o0,x,y,w,sz,text,o={}){const lh=Math.round(sz*1.42),lines=EST(text,sz,w-24,0),h=lines*lh+16;BUBBLE(o0,x,y,w,h);SAYW(x+w-12,y+sz+6,sz,N,text,Object.assign({w:w-24,lh},o));return y+h}
function EST(text,sz,mw,c0){let n=1,cw=c0||0;text.split(/\s+/).filter(w=>NRM(w)).forEach(w=>{const ew=(NRM(w).length+(w.length-NRM(w).length)*.6)*sz*.48+sz*.5;if(cw>0&&cw+ew>mw){n++;cw=0}cw+=ew});return n}
const WALLET=(x,y,s=1)=>RR(+F(x-44*s),+F(y-58*s),+F(88*s),+F(58*s),+F(9*s))+`M${F(x-44*s)},${F(y-40*s)} h${F(88*s)} M${F(x+20*s)},${F(y-40*s)} v${F(14*s)} h${F(24*s)} `;
const FURN=(x,y,s=1)=>`M${F(x-46*s)},${y} A${F(46*s)},${F(42*s)} 0 0,1 ${F(x+46*s)},${y} Z M${F(x-16*s)},${y} v${F(-12*s)} a${F(16*s)},${F(14*s)} 0 0,1 ${F(32*s)},0 v${F(12*s)} `;
const BUFF=(x,y,s=1)=>EL(x,+F(y-34*s),+F(40*s),+F(20*s))+EL(+F(x+46*s),+F(y-44*s),+F(13*s),+F(10*s))+`M${F(x+40*s)},${F(y-52*s)} q${F(-4*s)},${F(-14*s)} ${F(-16*s)},${F(-12*s)} M${F(x+54*s)},${F(y-52*s)} q${F(6*s)},${F(-14*s)} ${F(18*s)},${F(-10*s)} M${F(x-26*s)},${F(y-18*s)} v${F(18*s)} M${F(x-10*s)},${F(y-16*s)} v${F(16*s)} M${F(x+14*s)},${F(y-16*s)} v${F(16*s)} M${F(x+28*s)},${F(y-18*s)} v${F(18*s)} M${F(x-40*s)},${F(y-36*s)} q${F(-10*s)},${F(6*s)} ${F(-8*s)},${F(20*s)} `;
const SHIP=(x,y,s=1)=>`M${F(x-70*s)},${y} h${F(140*s)} l${F(-18*s)},${F(26*s)} h${F(-104*s)} Z M${F(x-40*s)},${y} v${F(-24*s)} h${F(60*s)} v${F(24*s)} M${F(x-4*s)},${F(y-24*s)} v${F(-30*s)} h${F(16*s)} v${F(30*s)} M${F(x-30*s)},${F(y-12*s)} h${F(10*s)} M${F(x-12*s)},${F(y-12*s)} h${F(10*s)} `;
const FACT=(x,y,s=1)=>`M${F(x-54*s)},${y} V${F(y-40*s)} l${F(24*s)},${F(-18*s)} v${F(18*s)} l${F(24*s)},${F(-18*s)} v${F(18*s)} l${F(24*s)},${F(-18*s)} v${F(18*s)} H${F(x+36*s)} V${F(y-96*s)} h${F(16*s)} V${y} Z M${F(x-40*s)},${F(y-24*s)} h${F(14*s)} v${F(12*s)} h${F(-14*s)} Z M${F(x-12*s)},${F(y-24*s)} h${F(14*s)} v${F(12*s)} h${F(-14*s)} Z `;
const SMOKE=(x,y,s=1)=>`M${x},${y} q${F(-14*s)},${F(-10*s)} 0,${F(-20*s)} q${F(16*s)},${F(-10*s)} ${F(4*s)},${F(-24*s)} q${F(-12*s)},${F(-12*s)} ${F(6*s)},${F(-26*s)} `;
const SWD=(x,y,s=1)=>`M${x},${F(y-74*s)} l${F(-7*s)},${F(12*s)} V${F(y-18*s)} h${F(14*s)} V${F(y-62*s)} Z M${F(x-16*s)},${F(y-18*s)} h${F(32*s)} M${x},${F(y-18*s)} v${F(18*s)} `;
const HELM=(x,y,s=1)=>`M${F(x-26*s)},${y} a${F(26*s)},${F(26*s)} 0 0,1 ${F(52*s)},0 Z M${F(x-34*s)},${y} h${F(68*s)} M${x},${F(y-26*s)} v${F(-12*s)} `;
const BRICKS=(x,y,w,h,n)=>{const rh=h/n;let d=RC(x,y,w,h);for(let i=1;i<n;i++)d+=`M${x},${F(y+i*rh)} h${w} `;for(let i=0;i<n;i++){const off=i%2?0:20;for(let k=x+off+20;k<x+w-6;k+=40)d+=`M${F(k)},${F(y+i*rh)} v${F(rh)} `}return d};
const CHIPS=(x,y,s=1)=>`M${F(x-20*s)},${y} V${F(y-54*s)} l${F(5*s)},${F(-6*s)} l${F(5*s)},${F(6*s)} l${F(5*s)},${F(-6*s)} l${F(5*s)},${F(6*s)} l${F(5*s)},${F(-6*s)} l${F(5*s)},${F(6*s)} l${F(5*s)},${F(-6*s)} l${F(5*s)},${F(6*s)} V${y} Z `;
const SANDW=(x,y,s=1)=>`M${F(x-30*s)},${y} h${F(60*s)} L${x},${F(y-40*s)} Z M${F(x-24*s)},${F(y-6*s)} h${F(48*s)} `;
const PTAG=(x,y,w,h)=>`M${x},${y} l${F(h/2)},${F(-h/2)} h${w} v${h} h${-w} Z `+CI(+F(x+h/2+4),y,3);
const TREATY=(x,y,w,h)=>RC(x,y,w,h)+`M${x+14},${y+20} h${w-28} M${x+14},${y+36} h${w-28} M${x+14},${y+52} h${F((w-28)*.7)} `;
const HAT=(x,y,s=1)=>`M${F(x-26*s)},${y} h${F(52*s)} M${F(x-15*s)},${y} v${F(-26*s)} h${F(30*s)} v${F(26*s)} `;
const TARB=(x,y,s=1)=>`M${F(x-12*s)},${y} l${F(3*s)},${F(-18*s)} h${F(18*s)} l${F(3*s)},${F(18*s)} Z M${F(x+6*s)},${F(y-18*s)} q${F(8*s)},${F(2*s)} ${F(8*s)},${F(12*s)} `;
const PASS=(x,y,w,h)=>RR(x,y,w,h,6)+`M${x},${F(y+h*.35)} h${w} `;
const BHAND=(x,y,s=1)=>`M${F(x-60*s)},${y} q${F(-10*s)},${F(-30*s)} ${F(10*s)},${F(-34*s)} h${F(100*s)} q${F(24*s)},0 ${F(24*s)},${F(16*s)} q0,${F(14*s)} ${F(-20*s)},${F(18*s)} Z M${F(x+50*s)},${F(y-34*s)} q${F(22*s)},${F(-22*s)} ${F(36*s)},${F(-8*s)} M${F(x-60*s)},${y} l${F(-30*s)},${F(30*s)} M${F(x+64*s)},${F(y-16*s)} l${F(10*s)},${F(36*s)} `;
const PIGGY=(x,y,s=1)=>EL(x,+F(y-30*s),+F(40*s),+F(28*s))+`M${F(x+38*s)},${F(y-38*s)} h${F(12*s)} v${F(14*s)} h${F(-12*s)} M${F(x+10*s)},${F(y-56*s)} l${F(8*s)},${F(-12*s)} l${F(6*s)},${F(14*s)} M${F(x-22*s)},${F(y-6*s)} v${F(10*s)} M${F(x+20*s)},${F(y-6*s)} v${F(10*s)} M${F(x-10*s)},${F(y-58*s)} h${F(18*s)} M${F(x-40*s)},${F(y-34*s)} q${F(-12*s)},${F(-4*s)} ${F(-8*s)},${F(-14*s)} `;
const GLAS=(x,y,s=1)=>CI(+F(x-14*s),y,+F(11*s))+CI(+F(x+14*s),y,+F(11*s))+`M${F(x-3*s)},${y} h${F(6*s)} `;
const SCAF=(x,y,w,h)=>`M${x},${y} v${-h} M${x+w},${y} v${-h} M${F(x+w/2)},${y} v${-h} `+PT(3).map(i=>`M${x},${F(y-h*(i+1)/3)} h${w} `).join('')+`M${x},${y} L${F(x+w/2)},${F(y-h/3)} M${F(x+w/2)},${y} L${x+w},${F(y-h/3)} M${x},${F(y-h/3)} L${F(x+w/2)},${F(y-2*h/3)} `;
const BALE=(x,y,s=1)=>RR(+F(x-30*s),+F(y-40*s),+F(60*s),+F(40*s),+F(8*s))+`M${F(x-12*s)},${F(y-40*s)} v${F(40*s)} M${F(x+12*s)},${F(y-40*s)} v${F(40*s)} `;
const BOX3=(x,y,s=1)=>`M${F(x-26*s)},${y} V${F(y-40*s)} H${F(x+26*s)} V${y} Z M${F(x-26*s)},${F(y-40*s)} l${F(12*s)},${F(-12*s)} H${F(x+38*s)} l${F(-12*s)},${F(12*s)} M${F(x+38*s)},${F(y-52*s)} V${F(y-12*s)} L${F(x+26*s)},${y} M${x},${F(y-40*s)} v${F(40*s)} `;
const BOLL=(x,y,s=1)=>CI(+F(x-12*s),y,+F(13*s))+CI(+F(x+12*s),y,+F(13*s))+CI(x,+F(y-14*s),+F(13*s))+`M${F(x-14*s)},${F(y+12*s)} l${F(14*s)},${F(8*s)} l${F(14*s)},${F(-8*s)} M${x},${F(y+20*s)} v${F(22*s)} `;
const DOMI=(x,y,w,h,deg)=>{const r=RT(x,y,deg*Math.PI/180);return 'M'+r(-w/2,0)+' L'+r(-w/2,-h)+' L'+r(w/2,-h)+' L'+r(w/2,0)+' Z M'+r(-w/2,-h/2)+' L'+r(w/2,-h/2)+' '};
const CHART=(x,y,w,h)=>`M${x},${y-h} V${y} H${x+w} `;
const RISE=(x,y,w,h)=>`M${x+8},${y-10} L${F(x+w*.3)},${F(y-h*.2)} L${F(x+w*.55)},${F(y-h*.35)} L${F(x+w*.8)},${F(y-h*.7)} L${x+w-4},${y-h+4} `;
const DOVE=(x,y,s=1)=>`M${F(x-30*s)},${y} q${F(20*s)},${F(-4*s)} ${F(34*s)},${F(-16*s)} q${F(6*s)},${F(-8*s)} ${F(14*s)},${F(-4*s)} l${F(6*s)},${F(4*s)} l${F(-6*s)},${F(2*s)} q${F(-4*s)},${F(16*s)} ${F(-24*s)},${F(22*s)} Z M${F(x-4*s)},${F(y-10*s)} q${F(-6*s)},${F(-26*s)} ${F(-24*s)},${F(-30*s)} q${F(10*s)},${F(18*s)} ${F(10*s)},${F(30*s)} `;
const QUILL=(x,y,s=1)=>`M${x},${y} Q${F(x+10*s)},${F(y-40*s)} ${F(x+40*s)},${F(y-70*s)} Q${F(x+26*s)},${F(y-30*s)} ${x},${y} Z M${x},${y} l${F(-6*s)},${F(10*s)} `;
const HUT=(x,y,s=1)=>`M${F(x-16*s)},${y} V${F(y-16*s)} L${x},${F(y-30*s)} L${F(x+16*s)},${F(y-16*s)} V${y} Z `;
const BLDG=(x,y,ws,fh)=>{let d='',yy=y;ws.forEach((w,i)=>{d+=`M${F(x-w/2)},${yy} V${yy-fh} H${F(x+w/2)} V${yy} `;yy-=fh});return d+`M${F(x-ws[0]/2-14)},${y} H${F(x+ws[0]/2+14)} `};
const BAG=(x,y,s=1)=>RC(+F(x-16*s),+F(y-24*s),+F(32*s),+F(24*s))+`M${F(x-7*s)},${F(y-24*s)} v${F(-7*s)} h${F(14*s)} v${F(7*s)} `;
const HOE=(x,y,s=1)=>`M${x},${y} l${F(26*s)},${F(-46*s)} M${F(x+20*s)},${F(y-52*s)} l${F(14*s)},${F(8*s)} `;
const STETH=(x,y,s=1)=>`M${F(x-14*s)},${F(y-40*s)} q0,${F(26*s)} ${F(14*s)},${F(26*s)} q${F(14*s)},0 ${F(14*s)},${F(-26*s)} M${x},${F(y-14*s)} q0,${F(14*s)} ${F(12*s)},${F(14*s)} `+CI(+F(x+16*s),y,+F(6*s));
const NEWS=(x,y,w,h)=>RC(x,y,w,h)+`M${x+6},${y+10} h${w-12} M${x+6},${y+22} h${F((w-12)*.45)} M${x+6},${y+32} h${F((w-12)*.45)} M${F(x+w*.55)},${y+22} h${F(w*.38)} v${F(h-30)} h${F(-w*.38)} Z `;
const HAMM=(x,y,s=1)=>`M${x},${y} l${F(28*s)},${F(-28*s)} M${F(x+18*s)},${F(y-38*s)} l${F(20*s)},${F(20*s)} l${F(6*s)},${F(-6*s)} l${F(-20*s)},${F(-20*s)} Z `;
const SAW=(x,y,s=1)=>`M${x},${y} h${F(50*s)} l${F(-6*s)},${F(-16*s)} h${F(-44*s)} Z M${F(x+50*s)},${F(y-8*s)} h${F(14*s)} `;
const ROBE=(x,y,s=1)=>`M${F(x-12*s)},${F(y-44*s)} h${F(24*s)} l${F(12*s)},${F(44*s)} h${F(-48*s)} Z M${x},${F(y-44*s)} v${F(44*s)} `;
const SEAL=(x,y,r)=>CI(x,y,r)+CI(x,y,+F(r*.8));
const CHAIN=(x,y,n,r=10)=>PT(n).map(i=>i%2?`M${x+i*r*1.6-r*.4},${y} h${F(r*.8+r)} `:EL(+F(x+i*r*1.6+r*.4),y,+F(r*1.1),+F(r*.7))).join('');
const BOOKS=(x,y)=>SPINE(x,y,18,60)+SPINE(x+20,y,18,52)+SPINE(x+40,y,18,64);
const OFFICE=(x,y,s=1)=>RC(+F(x-50*s),+F(y-60*s),+F(100*s),+F(60*s))+`M${F(x-58*s)},${F(y-60*s)} L${x},${F(y-82*s)} L${F(x+58*s)},${F(y-60*s)} Z `;
const PSCR=(x,y,w,h)=>RC(x,y,w,h)+`M${x+w-12},${y+14} H${x+12} M${x+w-12},${y+28} H${x+12} M${x+w-12},${y+42} H${F(x+w*.4)} `;
/* إيد غريبة: كم أزرق + إيد */
const FHAND=(x,y,s=1)=>`M${F(x+60*s)},${F(y-12*s)} h${F(-34*s)} v${F(24*s)} h${F(34*s)} M${F(x+26*s)},${F(y-10*s)} h${F(-30*s)} q${F(-8*s)},${F(4*s)} 0,${F(8*s)} h${F(12*s)} M${F(x+26*s)},${F(y+10*s)} h${F(-24*s)} `;
const MOUTH=(x,y)=>`M${x-8},${y} q8,6 16,0 `;
/* ختم دايري ومكتوب جوّاه */
function SEALW(o,x,y,r,txt,col){P(o,SEAL(x,y,r),col||R,4,.4,'#fff');W(o+.1,x,y+Math.round(r*.22),txt,Math.round(r*.55),col||R,'middle')}
/* شخص بطربوش / ببرنيطة: x المنتصف، y أعلى الراس */
const TMANP=(x,y,h)=>MAN(x,y,h);
function PERS(o,x,y,h,col,hat,lab){P(o,MAN(x,y,h),col,3,.5);if(hat=='t')P(o+.15,TARB(x,y+2,h/90),R,3,.3,'#E58A7F');else if(hat=='h')P(o+.15,HAT(x,y+3,h/110),N,3,.3,N);else if(hat=='u')P(o+.15,TURB(x,y,h),col,3,.3,'#fff');if(lab)W(o+.25,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* لحية (محمد علي): تحت راس MAN(x,y,h) */
const BEARD=(x,y,h)=>{const r=h*.15;return `M${F(x-r*.8)},${F(y+r*1.5)} Q${F(x-r*.9)},${F(y+r*3.6)} ${x},${F(y+r*4)} Q${F(x+r*.9)},${F(y+r*3.6)} ${F(x+r*.8)},${F(y+r*1.5)} `};
function MALI(o,x,y,h,lab){P(o,MAN(x,y,h),N,4,.5);P(o+.15,TURB(x,y,h),N,3,.3,'#fff');P(o+.25,BEARD(x,y,h),GR,3,.3,'#eee');if(lab!==0)W(o+.3,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}

/* ---------- من L4A (نفس رسم إسماعيل والمراية وموتيفات الدرس) ---------- */
const RED2='#C0392B',GRY='#7a8285',SHADE='#3a3f41';
const FEZH=(x,y,h)=>{const r=h*.15;return `M${F(x-r*.95)},${F(y+r*.45)} L${F(x-r*.72)},${F(y-r*.9)} H${F(x+r*.72)} L${F(x+r*.95)},${F(y+r*.45)} Z `};
const TASS=(x,y,h)=>{const r=h*.15;return `M${x},${F(y-r*.9)} q${F(r*.9)},${F(r*.1)} ${F(r*1.05)},${F(r*1.2)} `};
const TURBA=(x,y,h,k=1.6)=>{const r=h*.15;return EL(x,+F(y-r*.15),+F(r*k),+F(r*.95))+`M${F(x-r*k*.8)},${F(y-r*.35)} q${F(r*k*.8)},${F(r*.5)} ${F(r*k*1.6)},0 `};
const BEARDA=(x,y,h,L=1.6)=>{const r=h*.15;return `M${F(x-r*.9)},${F(y+r*1.25)} Q${F(x-r*.8)},${F(y+r*(2+L))} ${x},${F(y+r*(2.3+L))} Q${F(x+r*.8)},${F(y+r*(2+L))} ${F(x+r*.9)},${F(y+r*1.25)} `};
/* الخديو إسماعيل (نفس رسمة L4A: طربوش وشُرّابة ودقن قصيرة ونيشان) */
function ISMA(o,x,y,h,lab){const r=h*.15;P(o,MAN(x,y,h),N,3,.6);P(o+.2,FEZH(x,y,h),RED2,3,.35,RED2);P(o+.3,TASS(x,y,h),N,2.5,.2);P(o+.35,BEARDA(x,y,h,.5),N,2.5,.3,'#6b5a4a');
 P(o+.45,`M${F(x-h*.12)},${F(y+h*.4)} L${F(x+h*.1)},${F(y+h*.62)} `+CI(+F(x+h*.08),+F(y+h*.46),+F(h*.035))+CI(+F(x-h*.07),+F(y+h*.52),+F(h*.035)),YD,3,.3,Y);
 if(lab!==false)W(o+.3,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
const MIRR=(x,y,s=1)=>EL(x,y,+F(34*s),+F(46*s))+`M${x},${F(y+46*s)} v${F(18*s)} M${F(x-20*s)},${F(y+64*s)} h${F(40*s)} `;
const BOATS=(x,y,s=1)=>SAIL(x,y,s)+CI(+F(x-12*s),+F(y-6*s),+F(4*s))+CI(+F(x+12*s),+F(y-6*s),+F(4*s));
const TGT=(x,y,r)=>CI(x,y,r)+CI(x,y,+F(r*.66))+CI(x,y,+F(r*.33));
const DART=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),p=(d,k)=>F(x1+d*Math.cos(a+k))+','+F(y1+d*Math.sin(a+k));return `M${x1},${y1} L${x2},${y2} M${x1},${y1} L${p(18,.5)} M${x1},${y1} L${p(18,-.5)} M${p(10,0)} L${p(26,.45)} M${p(10,0)} L${p(26,-.45)} `};
const XSW=(x,y,s=1)=>`M${F(x-40*s)},${F(y+40*s)} L${F(x+36*s)},${F(y-36*s)} M${F(x+40*s)},${F(y+40*s)} L${F(x-36*s)},${F(y-36*s)} M${F(x-36*s)},${F(y+22*s)} l${F(16*s)},${F(16*s)} M${F(x+36*s)},${F(y+22*s)} l${F(-16*s)},${F(16*s)} `;
const MIC=(x,y,s=1)=>RR(+F(x-12*s),+F(y-40*s),+F(24*s),+F(40*s),+F(12*s))+`M${F(x-20*s)},${F(y-14*s)} q0,${F(26*s)} ${F(20*s)},${F(26*s)} q${F(20*s)},0 ${F(20*s)},${F(-26*s)} M${x},${F(y+12*s)} v${F(30*s)} M${F(x-16*s)},${F(y+42*s)} h${F(32*s)} `;
const THRONE=(x,y,s=1)=>`M${F(x-40*s)},${y} V${F(y-120*s)} q${F(40*s)},${F(-30*s)} ${F(80*s)},0 V${y} M${F(x-52*s)},${F(y-50*s)} h${F(104*s)} M${F(x-52*s)},${F(y-50*s)} v${F(-30*s)} M${F(x+52*s)},${F(y-50*s)} v${F(-30*s)} `;
const GRAB=(x,y,s=1)=>RR(+F(x-14*s),+F(y-12*s),+F(28*s),+F(24*s),+F(8*s))+`M${F(x-6*s)},${F(y-12*s)} v${F(24*s)} M${F(x+3*s)},${F(y-12*s)} v${F(24*s)} `;

/* ---------- إضافات L4C ---------- */
const LMP='#FFF6D6';
/* شخص حقيقي برسم تخيّلي: afg الأفغاني (عمامة كبيرة ودقن طويلة)، abd محمد عبده (عمامة أصغر ودقن قصيرة)، lut لطفي السيد (طربوش ونضارة)،
   tah الطهطاوي (نفس رسمة L4B: عمامة)، kam مصطفى كامل (طربوش وشنب)، far محمد فريد (طربوش ودقن) */
function FIGX(o,x,y,h,kind,col,lab){const r=h*.15;P(o,MAN(x,y,h),col,3,.5);
 if(kind=='afg'){P(o+.15,TURBA(x,y,h,1.75),col,3,.3,'#fff');P(o+.25,BEARDA(x,y,h,1.6),GRY,2.5,.3,'#eef0f0')}
 else if(kind=='abd'){P(o+.15,TURBA(x,y,h,1.3),col,3,.3,'#fff');P(o+.25,BEARDA(x,y,h,.8),N,2.5,.3,'#8a7a6a')}
 else if(kind=='tah'){P(o+.15,TURB(x,y,h),col,3,.3,'#fff')}
 else if(kind=='lut'){P(o+.15,TARB(x,y+2,h/90),R,3,.3,'#E58A7F');P(o+.25,GLAS(x,+F(y+r*.95),+F(r/16)),N,2,.3)}
 else if(kind=='kam'){P(o+.15,TARB(x,y+2,h/90),R,3,.3,'#E58A7F');P(o+.25,`M${F(x-r*.6)},${F(y+r*1.45)} q${F(r*.3)},${F(-r*.25)} ${F(r*.6)},0 q${F(r*.3)},${F(-r*.25)} ${F(r*.6)},0`,N,3,.2)}
 else if(kind=='far'){P(o+.15,TARB(x,y+2,h/90),R,3,.3,'#E58A7F');P(o+.25,BEARDA(x,y,h,.9),N,2.5,.3,'#6b5a4a')}
 if(lab!==false)W(o+.2,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* كارت عنوان */
function TITLE(o,text,hl,sz){P(o,RC(16,84,1034,70),BRN,4,.6,CREAM);SAYW(1030,134,sz||34,N,text,{hl:hl||{}})}
/* مركب البعثة (موتيف L4A) */
const BOATB=(o,x,y,s)=>{P(o,BOATS(x,y,s),BLU,3,.4,'#fff');P(o+.2,WAVY(x-60*s,y+14*s,x+60*s,5),BLU,3,.3)};
/* لمبة الأفكار */
const LAMP=(o,x,y,s)=>{P(o,BULB(x,y,s),YD,4,.4,LYL);P(o+.2,RAYS(x,y,18*s,26*s,8),YD,3,.3)};
/* ميكروسكوب: x,y القاعدة */
const MICRO=(x,y,s=1)=>`M${F(x-30*s)},${y} h${F(60*s)} M${F(x+16*s)},${y} V${F(y-34*s)} q0,${F(-26*s)} ${F(-24*s)},${F(-40*s)} M${F(x-20*s)},${F(y-58*s)} l${F(14*s)},${F(-20*s)} l${F(12*s)},${F(8*s)} l${F(-14*s)},${F(20*s)} Z M${F(x-16*s)},${F(y-20*s)} h${F(32*s)} `;
/* راس فيه ترس */
const HEADG=(x,y,s=1)=>`M${F(x+30*s)},${F(y+50*s)} V${F(y+20*s)} Q${F(x+50*s)},${F(y-10*s)} ${F(x+40*s)},${F(y-40*s)} Q${F(x+20*s)},${F(y-80*s)} ${F(x-20*s)},${F(y-70*s)} Q${F(x-56*s)},${F(y-60*s)} ${F(x-52*s)},${F(y-20*s)} l${F(-10*s)},${F(16*s)} l${F(12*s)},${F(4*s)} v${F(14*s)} q${F(6*s)},${F(10*s)} ${F(26*s)},${F(6*s)} V${F(y+50*s)} `;
/* صندوق انتخاب بورقة */
const BALLOT=(x,y,s=1)=>RC(+F(x-36*s),+F(y-56*s),+F(72*s),+F(56*s))+`M${F(x-16*s)},${F(y-56*s)} h${F(32*s)} `;
const VOTE=(x,y,s=1)=>RC(+F(x-12*s),+F(y-86*s),+F(24*s),+F(32*s))+`M${F(x-6*s)},${F(y-72*s)} l${F(4*s)},${F(5*s)} l${F(8*s)},${F(-9*s)} `;
/* يافطة على عصاية */
const SIGN=(x,y,w,h)=>RC(x,y,w,h)+`M${F(x+w/2)},${y+h} v${F(Math.min(50,h*.6))} `;
/* ورقة نتيجة (تقويم) */
const CALP=(x,y,w,h)=>RC(x,y,w,h)+`M${x},${F(y+h*.26)} h${w} M${F(x+w*.25)},${y-8} v16 M${F(x+w*.75)},${y-8} v16 `;
/* غربال */
const SIEVE=(x,y,s=1)=>`M${F(x-60*s)},${y} h${F(120*s)} l${F(-14*s)},${F(30*s)} h${F(-92*s)} Z `+PT(5).map(i=>`M${F(x-40*s+i*20*s)},${F(y+6*s)} v${F(18*s)} `).join('');
/* قطر بعربيتين */
const TRAIN=(x,y,s=1)=>RC(+F(x-60*s),+F(y-40*s),+F(50*s),+F(40*s))+RC(+F(x-4*s),+F(y-40*s),+F(60*s),+F(40*s))+`M${F(x+56*s)},${F(y-40*s)} v${F(-14*s)} h${F(10*s)} v${F(14*s)} `+CI(+F(x-44*s),+F(y+4*s),+F(7*s))+CI(+F(x-24*s),+F(y+4*s),+F(7*s))+CI(+F(x+12*s),+F(y+4*s),+F(7*s))+CI(+F(x+40*s),+F(y+4*s),+F(7*s));
/* سحابة */
const CLOUD=(x,y,s=1)=>`M${F(x-60*s)},${y} q${F(-24*s)},${F(-30*s)} ${F(10*s)},${F(-40*s)} q${F(14*s)},${F(-36*s)} ${F(50*s)},${F(-20*s)} q${F(30*s)},${F(-24*s)} ${F(52*s)},${F(8*s)} q${F(36*s)},${F(10*s)} ${F(10*s)},${F(52*s)} Z `;
/* موبايل */
const MOB=(x,y,w,h)=>RR(x,y,w,h,12)+`M${F(x+w/2-10)},${y+h-10} h20 `+RC(x+10,y+16,w-20,F(h*.6));
/* طير صغير */
const BIRD=(x,y,s=1)=>`M${F(x-14*s)},${y} q${F(7*s)},${F(-10*s)} ${F(14*s)},0 q${F(7*s)},${F(-10*s)} ${F(14*s)},0 `;
/* كوبري بين شطين */
const KOBRI=(x,y,w)=>`M${x},${y} h${w} M${x},${y+12} h${w} M${x},${y+12} Q${F(x+w/2)},${y+80} ${x+w},${y+12} `+PT(5).map(i=>`M${F(x+w*(i+1)/6)},${y+12} v${F(14+Math.sin(Math.PI*(i+1)/6)*50)} `).join('');
const SHORE=(x,y,w,h)=>`M${x},${y} h${w} v${h} h${-w} `;
/* حلقة سلسلة (الدرس ٣) */
const CHLINK=(x,y,s=1)=>EL(x,y,+F(26*s),+F(14*s))+EL(+F(x+40*s),y,+F(26*s),+F(14*s));
/* عملة بوشّين */
const DISC=(x,y,r)=>CI(x,y,r)+CI(x,y,+F(r*.86));
/* شط بحر */
const SEA=(x1,y,x2)=>WAVY(x1,y,x2,6)+WAVY(x1,y+16,x2,6);
/* تاج مايل (واقع): نفس CROWN متلفّ بزاوية */
const CROWNR=(x,y,s,deg)=>{const r=RT(x,y,deg*Math.PI/180);return 'M'+[[-60,0],[-72,-62],[-36,-30],[0,-80],[36,-30],[72,-62],[60,0]].map(([a,b])=>r(a*s,b*s)).join(' L')+' Z '};
/* كاس دوري */
const CUP=(x,y,s=1)=>`M${F(x-34*s)},${y} q0,${F(56*s)} ${F(34*s)},${F(56*s)} q${F(34*s)},0 ${F(34*s)},${F(-56*s)} Z M${x},${F(y+56*s)} v${F(20*s)} M${F(x-22*s)},${F(y+80*s)} h${F(44*s)} M${F(x-34*s)},${F(y+10*s)} q${F(-20*s)},0 ${F(-14*s)},${F(22*s)} l${F(16*s)},${F(8*s)} M${F(x+34*s)},${F(y+10*s)} q${F(20*s)},0 ${F(14*s)},${F(22*s)} l${F(-16*s)},${F(8*s)} `;
/* طريق داخل لبعيد */
const ROAD=(x,y,w,h)=>`M${x},${y} L${F(x+w*.42)},${y-h} M${x+w},${y} L${F(x+w*.58)},${y-h} `+PT(4).map(i=>{const t=i/4,t2=(i+.5)/4;return `M${F(x+w/2)},${F(y-h*t)} L${F(x+w/2)},${F(y-h*t2)} `}).join('');
/* ورقة امتحان */
const EXAM=(x,y,w,h)=>RC(x,y,w,h)+`M${x+10},${y+18} h${w-20} M${x+10},${y+34} h${w-20} M${x+10},${y+50} h${F((w-20)*.6)} `;
/* خريطة مصر بقناة: يرجع نقطة بداية/نهاية القناة على EGO(x,y,s) */
const CANP=(x,y,s)=>({a:[+F(x+290*s),+F(y+10*s)],b:[+F(x+300*s),+F(y+100*s)]});
const SPK=(x,y,s=1)=>`M${x},${F(y-8*s)} h${F(10*s)} l${F(12*s)},${F(-10*s)} v${F(36*s)} l${F(-12*s)},${F(-10*s)} h${F(-10*s)} Z M${F(x+30*s)},${F(y-4*s)} q${F(8*s)},${F(9*s)} 0,${F(18*s)} `;
/* سؤال مراجعة: ؟ + عدّاد الوقفة على أول وقفة */
const RQ=(y,qx,qy)=>{Q(atp(),qx,qy,2);CDR2(atp(),qx-80,qy-10,14,2)};

/* ---------- إضافات L5A ---------- */
const MSK='#6C3483',LMS='#F4ECF7',ORN='#E67E22',KHK='#8A7A3A';
/* من L4A: كف بخمس صوابع، وعين مقفولة، وملعب */
const FING=(x,y,s=1)=>[[-.95,-.35],[-.55,-1.25],[0,-1.45],[.55,-1.3],[1.0,-.75]].map(([a,b])=>[+F(x-a*100*s),+F(y+b*100*s)]);
function PALM(o,x,y,s,col,d){const t=FING(x,y,s);P(o,EL(x,y,+F(62*s),+F(48*s)),N,4,.5,SKIN);P(o+(d||.3),t.map((q,i)=>`M${F(x+(q[0]-x)*.35)},${F(y+(q[1]-y)*.3)} L${q[0]},${q[1]}`).join(' '),N,+F(14*s),.7);return t}
const EYEC=(x,y,s=1)=>`M${F(x-22*s)},${y} q${F(22*s)},${F(12*s)} ${F(44*s)},0 M${F(x-12*s)},${F(y+8*s)} l-4,8 M${x},${F(y+10*s)} v9 M${F(x+12*s)},${F(y+8*s)} l4,8 `;
const FIELD=(x,y,w,h)=>RC(x,y,w,h)+`M${F(x+w/2)},${y} v${h} `+CI(+F(x+w/2),+F(y+h/2),+F(h*.18))+RC(x,+F(y+h*.3),+F(w*.1),+F(h*.4))+RC(+F(x+w*.9),+F(y+h*.3),+F(w*.1),+F(h*.4));
/* الإيد الغريبة (موتيف الدرس ٥): كم أزرق داخل من الشمال (برّه) + قبضة بخمس صوابع مقفولة. x,y مركز القبضة. يرجع مكان الصوابع */
const GHF=(x,y,s=1)=>PT(4).map(i=>[+F(x+34*s),+F(y-27*s+i*18*s)]).concat([[+F(x-4*s),+F(y-44*s)]]);
function GHAND(o,x,y,s,L){s=s||1;L=L||200;P(o,`M${F(x-34*s)},${F(y-30*s)} H${F(x-34*s-L*s)} M${F(x-34*s)},${F(y+30*s)} H${F(x-34*s-L*s)} M${F(x-34*s)},${F(y-34*s)} v${F(68*s)} M${F(x-50*s)},${F(y-32*s)} v${F(64*s)}`,FRN,5,.4,null);
 P(o+.25,RR(+F(x-32*s),+F(y-36*s),+F(66*s),+F(72*s),+F(18*s)),N,4,.4,SKIN);
 P(o+.45,PT(4).map(i=>`M${F(x+26*s)},${F(y-36*s+i*18*s)} q${F(16*s)},${F(9*s)} 0,${F(18*s)} `).join('')+`M${F(x-24*s)},${F(y-36*s)} q${F(24*s)},${F(-18*s)} ${F(40*s)},${F(2*s)} `,N,3,.4);return GHF(x,y,s)}
/* قناع مسرح: وش مبتسم (k=1) أو عابس (k=-1). x,y المركز */
const MFACE=(x,y,s=1)=>`M${F(x-40*s)},${F(y-40*s)} Q${x},${F(y-62*s)} ${F(x+40*s)},${F(y-40*s)} Q${F(x+48*s)},${F(y+22*s)} ${x},${F(y+58*s)} Q${F(x-48*s)},${F(y+22*s)} ${F(x-40*s)},${F(y-40*s)} Z `;
const MFEAT=(x,y,s,k)=>(k>0?`M${F(x-26*s)},${F(y-8*s)} q${F(9*s)},${F(-12*s)} ${F(18*s)},0 M${F(x+8*s)},${F(y-8*s)} q${F(9*s)},${F(-12*s)} ${F(18*s)},0 M${F(x-22*s)},${F(y+16*s)} q${F(22*s)},${F(24*s)} ${F(44*s)},0 `
 :`M${F(x-26*s)},${F(y-16*s)} l${F(18*s)},${F(8*s)} M${F(x+26*s)},${F(y-16*s)} l${F(-18*s)},${F(8*s)} M${F(x-22*s)},${F(y+34*s)} q${F(22*s)},${F(-22*s)} ${F(44*s)},0 `);
function MASK(o,x,y,s,k){P(o,MFACE(x,y,s),MSK,4,.5,k>0?'#FFF6D6':'#E3DCEA');P(o+.3,MFEAT(x,y,s,k),N,4,.4)}
/* قناع بوشّين على عصاية: المبتسم قدام يمين، والعابس ورا شمال */
function MASK2(o,x,y,s,front){P(o,`M${F(x-10*s)},${F(y+56*s)} v${F(90*s)}`,BRN,6,.3);
 if(front==-1){MASK(o+.1,Math.round(x+34*s),Math.round(y-6*s),s*.9,1);MASK(o+.3,Math.round(x-24*s),y,s,-1)}else{MASK(o+.1,Math.round(x-44*s),Math.round(y-6*s),s*.9,-1);MASK(o+.3,x,y,s,1)}}
/* نابليون: بدلة وقبعة بقرنين */
const BICORN=(x,y,h)=>{const r=h*.15;return `M${F(x-r*2)},${F(y+r*.5)} Q${x},${F(y-r*1.9)} ${F(x+r*2)},${F(y+r*.5)} Q${x},${F(y-r*.2)} ${F(x-r*2)},${F(y+r*.5)} Z `};
function NAPO(o,x,y,h,lab){const r=h*.15;P(o,MAN(x,y,h),FRN,4,.5);P(o+.2,BICORN(x,y,h),N,3,.3,N);P(o+.3,`M${F(x-h*.12)},${F(y+h*.34)} h${F(h*.24)} M${F(x-h*.1)},${F(y+h*.42)} l${F(h*.1)},${F(h*.06)} l${F(h*.1)},${F(-h*.06)}`,YD,3,.3);if(lab!==false)W(o+.3,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* شامبليون: بكراسة وقلم */
function CHAMP(o,x,y,h,lab){P(o,MAN(x,y,h),BLU,4,.5);P(o+.2,`M${F(x-h*.35)},${F(y+h*.3)} h${F(h*.18)} v${F(h*.24)} h${F(-h*.18)} Z`,N,3,.3,'#fff');P(o+.3,PENCIL(+F(x+h*.2),+F(y+h*.5),h/200),N,2,.3,Y);if(lab!==false)W(o+.3,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* عسكري ببدلة كاكي وخوذة، دراعه ممدود لليمين */
function SOLD(o,x,y,h){const r=h*.15;P(o,MAN(x,y,h),KHK,4,.5);P(o+.2,`M${F(x-r*1.4)},${F(y+r*.6)} a${F(r*1.4)},${F(r*1.3)} 0 0,1 ${F(r*2.8)},0 Z M${F(x-r*1.9)},${F(y+r*.6)} h${F(r*3.8)}`,KHK,3,.3,'#D8CFA0')}
/* حجر رشيد: لوح غامق بتلات طبقات. x,y الركن الشمال فوق */
const ROSE=(x,y,w,h)=>`M${x},${y+h} V${y+22} Q${x+4},${y} ${x+26},${y-2} L${F(x+w*.6)},${y+8} L${x+w-18},${y+2} Q${x+w},${y+6} ${x+w},${y+26} V${y+h} Z `;
const ROSEL=(x,y,w,h)=>`M${x},${F(y+h*.36)} H${x+w} M${x},${F(y+h*.68)} H${x+w} `;
/* مكنة جعانة: صندوق ببقّ مفتوح على الشمال ومدخنة. x,y المركز */
const MACH=(x,y,s=1)=>RR(+F(x-70*s),+F(y-60*s),+F(140*s),+F(120*s),+F(14*s))+`M${F(x+30*s)},${F(y-60*s)} v${F(-50*s)} h${F(22*s)} v${F(50*s)} `+GEAR(+F(x+22*s),+F(y+14*s),+F(18*s));
const JAW=(x,y,s=1)=>`M${F(x-70*s)},${F(y-34*s)} L${F(x-22*s)},${F(y-6*s)} L${F(x-70*s)},${F(y+28*s)} M${F(x-62*s)},${F(y-29*s)} l${F(4*s)},${F(9*s)} l${F(8*s)},${F(-4*s)} l${F(4*s)},${F(9*s)} l${F(8*s)},${F(-4*s)} M${F(x-62*s)},${F(y+23*s)} l${F(4*s)},${F(-9*s)} l${F(8*s)},${F(4*s)} l${F(4*s)},${F(-9*s)} l${F(8*s)},${F(4*s)} `;
/* كشك عصير */
const KIOSK=(x,y,s=1)=>RC(+F(x-60*s),+F(y-60*s),+F(120*s),+F(60*s))+`M${F(x-70*s)},${F(y-60*s)} l${F(12*s)},${F(-30*s)} h${F(116*s)} l${F(12*s)},${F(30*s)} Z M${F(x-34*s)},${F(y-90*s)} l${F(-6*s)},${F(30*s)} M${x},${F(y-90*s)} v${F(30*s)} M${F(x+34*s)},${F(y-90*s)} l${F(6*s)},${F(30*s)} M${F(x+44*s)},${F(y-60*s)} v${F(-56*s)} `;
const CRATE=(x,y,s=1)=>RC(+F(x-30*s),+F(y-28*s),+F(60*s),+F(28*s))+`M${F(x-30*s)},${F(y-14*s)} h${F(60*s)} `;
const ORNG=(x,y,s=1)=>CI(+F(x-16*s),+F(y-36*s),+F(9*s))+CI(x,+F(y-38*s),+F(9*s))+CI(+F(x+16*s),+F(y-36*s),+F(9*s));
/* ماسورة شافطة: من (x1,y1) لـ (x2,y2) بخطين متوازيين */
const PIPE=(x1,y1,x2,y2,w=10)=>`M${x1},${y1-w} L${x2},${y2-w} M${x1},${y1+w} L${x2},${y2+w} M${x2},${y2-w-6} v${2*w+12} `;
/* جزمة عسكري مغروسة: x الطرف الشمال، y الأرض */
const BOOT=(x,y,s=1)=>`M${x},${F(y-90*s)} V${F(y-10*s)} H${F(x+50*s)} q${F(10*s)},0 ${F(10*s)},${F(10*s)} V${y} H${F(x-4*s)} V${F(y-90*s)} Z M${F(x-6*s)},${F(y-90*s)} h${F(32*s)} `;
/* ساعة رملية */
const HGL=(x,y,s=1)=>`M${F(x-24*s)},${F(y-40*s)} h${F(48*s)} M${F(x-24*s)},${F(y+40*s)} h${F(48*s)} M${F(x-18*s)},${F(y-40*s)} L${F(x+18*s)},${F(y+40*s)} M${F(x+18*s)},${F(y-40*s)} L${F(x-18*s)},${F(y+40*s)} `;
/* جدر شجرة طويل نازل */
const ROOT=(x,y,s=1)=>`M${x},${y} V${F(y+90*s)} M${x},${F(y+30*s)} q${F(-30*s)},${F(20*s)} ${F(-40*s)},${F(70*s)} M${x},${F(y+40*s)} q${F(30*s)},${F(20*s)} ${F(36*s)},${F(66*s)} M${x},${F(y+70*s)} q${F(-14*s)},${F(14*s)} ${F(-16*s)},${F(40*s)} `;
const CLK=(x,y,r)=>CI(x,y,r)+`M${x},${y} V${F(y-r*.65)} M${x},${y} L${F(x+r*.45)},${F(y+r*.2)} `;
const FRAME=(x,y,w,h)=>RC(x,y,w,h)+RC(x+12,y+12,w-24,h-24);
/* مكنة طباعة قديمة (مكبس): x المنتصف، y الأرض */
const PRSS=(x,y,s=1)=>`M${F(x-50*s)},${y} V${F(y-110*s)} H${F(x+50*s)} V${y} M${F(x-60*s)},${y} h${F(120*s)} M${x},${F(y-110*s)} v${F(40*s)} M${F(x-26*s)},${F(y-90*s)} h${F(52*s)} M${F(x-34*s)},${F(y-70*s)} h${F(68*s)} v${F(12*s)} h${F(-68*s)} Z M${F(x-40*s)},${F(y-30*s)} h${F(80*s)} `;
/* ورقة طالعة من المكنة */
const SHEET=(x,y,w,h)=>RC(x,y,w,h)+`M${x+8},${y+12} h${w-16} M${x+8},${y+24} h${w-16} M${x+8},${y+36} h${F((w-16)*.6)} `;
/* شعلة مطفية: لهب + دخان صغير */
const OUTF=(x,y,s=1)=>`M${x},${y} q${F(-12*s)},${F(-12*s)} 0,${F(-26*s)} q${F(12*s)},${F(14*s)} 0,${F(26*s)} Z M${F(x-14*s)},${F(y+2*s)} h${F(28*s)} `;
/* منشور ملفوف */
const ROLL=(x,y,s=1)=>RC(+F(x-30*s),+F(y-12*s),+F(60*s),+F(24*s))+EL(+F(x-30*s),y,+F(6*s),+F(12*s))+EL(+F(x+30*s),y,+F(6*s),+F(12*s));
/* هدية متغلّفة: x المنتصف، y الأرض */
const GIFT=(x,y,s=1)=>RC(+F(x-22*s),+F(y-36*s),+F(44*s),+F(36*s))+`M${x},${F(y-36*s)} v${F(36*s)} M${F(x-22*s)},${F(y-20*s)} h${F(44*s)} M${x},${F(y-36*s)} q${F(-14*s)},${F(-14*s)} ${F(-16*s)},0 M${x},${F(y-36*s)} q${F(14*s)},${F(-14*s)} ${F(16*s)},0 `;
/* شق كبير بين حاجتين */
const SPLIT=(x,y1,y2)=>`M${x},${y1} l-14,${F((y2-y1)*.2)} l20,${F((y2-y1)*.2)} l-20,${F((y2-y1)*.2)} l20,${F((y2-y1)*.2)} l-6,${F((y2-y1)*.2)} `;
/* ورقة مقطوعة نصين */
const TORN=(x,y,w,h)=>`M${x},${y} h${F(w*.45)} l-8,${F(h*.3)} l10,${F(h*.3)} l-6,${F(h*.4)} H${x} Z M${F(x+w*.55)},${y} H${x+w} V${y+h} H${F(x+w*.55-4)} l6,${F(-h*.4)} l-10,${F(-h*.3)} Z `;
/* بوست صغير */
const POST=(x,y,w)=>RR(x,y,w,30,6)+CI(x+w-14,y+15,7)+`M${x+w-28},${y+12} h${F(-(w-44))} M${x+w-28},${y+21} h${F(-(w-60))} `;
/* سهم بيلف (دوامة) */
const SWIRL=(x,y,r)=>`M${F(x+r)},${y} A${r},${r} 0 1,1 ${x},${F(y-r)} M${x},${F(y-r)} l10,-8 M${x},${F(y-r)} l10,8 `;
/* طفل صغير بتاج فرعوني */
function KID(o,x,y,h){P(o,MAN(x,y,h),G,3,.4);P(o+.2,PSCH(x,+F(y+h*.1),h/220),R,3,.3,'#fff')}
/* سقالة على مبنى صغير */
const BADGE2=(o,x,y,n,c)=>{P(o,CI(x,y,15),c||R,3,.25,'#fff');W(o+.08,x,y+8,n,20,c||R,'middle')};
const EXC=(x,y,s=1)=>`M${x},${F(y-60*s)} v${F(42*s)} `+CI(x,+F(y-4*s),+F(4*s));
const WIND=(x,y,s=1)=>`M${x},${y} h${F(-60*s)} q${F(-20*s)},0 ${F(-20*s)},${F(-14*s)} q0,${F(-12*s)} ${F(12*s)},${F(-12*s)} M${x},${F(y+18*s)} h${F(-80*s)} M${x},${F(y+36*s)} h${F(-50*s)} q${F(-16*s)},0 ${F(-16*s)},${F(12*s)} `;

/* ---------- إضافات L6A: سباق التتابع بالشعلة ---------- */
const TRK='#C0613A',LTR='#F6DCCF',FLM='#F08C1E';
/* مضمار: خطين + شرط بيضا. من x1 لـ x2 (x1 > x2 عادي)، y الخط الفوقاني */
const TRACK=(x1,x2,y,g=26)=>`M${x1},${y} H${x2} M${x1},${y+g} H${x2} `;
const TRKD=(x1,x2,y,g=26)=>DASH(Math.min(x1,x2)+10,y+g/2,Math.max(x1,x2)-10,Math.max(2,Math.round(Math.abs(x2-x1)/60)));
/* محطة على المضمار: عمود ودايرة. x، y الأرض */
const STN=(x,y,h=46)=>`M${x},${y} v${-h} `+CI(x,y-h-9,9);
/* عدّاء بيجري لليسار (الشمال): x,y أعلى الراس. الإيد القدامية عند (x-.24h , y+.34h) */
const RUN=(x,y,h)=>{const r=h*.15;return CI(x,+F(y+r),+F(r))+`M${F(x+h*.02)},${F(y+2*r)} L${F(x+h*.1)},${F(y+h*.6)} M${F(x+h*.04)},${F(y+h*.36)} L${F(x-h*.14)},${F(y+h*.46)} L${F(x-h*.24)},${F(y+h*.34)} M${F(x+h*.04)},${F(y+h*.36)} L${F(x+h*.2)},${F(y+h*.5)} M${F(x+h*.1)},${F(y+h*.6)} L${F(x-h*.08)},${F(y+h*.78)} L${F(x-h*.06)},${F(y+h)} M${F(x+h*.1)},${F(y+h*.6)} L${F(x+h*.26)},${F(y+h*.82)} L${F(x+h*.4)},${F(y+h*.8)} `};
/* شعلة في إيد: x,y نقطة المسكة. f = حجم النار */
function TCH(o,x,y,s,f){P(o,TORCH(x,y+Math.round(40*s),s),BRN,3,.25,PAP);P(o+.12,FLAME(x,+F(y+40*s-62*s),s*(f||1)),FLM,3,.3,Y)}
/* عدّاء شايل شعلة */
function RUNT(o,x,y,h,col,f){P(o,RUN(x,y,h),col||N,4,.4);TCH(o+.2,+F(x-h*.24),+F(y+h*.34-h*.2),h/200,f)}
/* شرارة صغيرة */
const SPK8=(x,y,s=1)=>STAR(x,y,+F(12*s));
/* نخلة: x القاعدة، y الأرض */
const NAKH=(x,y,s=1)=>{const tx=F(x+4*s),ty=F(y-150*s);return {tr:`M${x},${y} Q${F(x+16*s)},${F(y-70*s)} ${tx},${ty} `+PT(5).map(i=>`M${F(x+1*s+i*2.2*s-8*s)},${F(y-20*s-i*26*s)} h${F(16*s)} `).join(''),
 fr:[[-62,12],[-52,-28],[8,-44],[50,-30],[64,10]].map(([a,b])=>`M${tx},${ty} q${F(a*.45*s)},${F((b-26)*s*.6)} ${F(a*s)},${F(b*s)} `).join('')}};
const PYR=(x,y,s=1)=>`M${F(x-50*s)},${y} L${x},${F(y-58*s)} L${F(x+50*s)},${y} Z M${x},${F(y-58*s)} L${F(x+12*s)},${y} `;
/* فارس مملوكي على حصان باصص لليسار: x مركز الحصان، y الأرض */
const HORSE=(x,y,s=1)=>EL(x,+F(y-55*s),+F(46*s),+F(20*s))+`M${F(x-30*s)},${F(y-42*s)} v${F(42*s)} M${F(x-14*s)},${F(y-38*s)} v${F(38*s)} M${F(x+16*s)},${F(y-38*s)} v${F(38*s)} M${F(x+32*s)},${F(y-42*s)} v${F(42*s)} M${F(x-38*s)},${F(y-66*s)} L${F(x-56*s)},${F(y-98*s)} l${F(-22*s)},${F(10*s)} l${F(4*s)},${F(9*s)} l${F(22*s)},${F(-5*s)} M${F(x+46*s)},${F(y-60*s)} q${F(16*s)},${F(10*s)} ${F(10*s)},${F(38*s)} `;
function MAML(o,x,y,s,col){P(o,HORSE(x,y,s),BRN,3,.4,SAND);P(o+.2,MAN(x,+F(y-128*s),+F(72*s)),col||N,3,.3);P(o+.3,TURB(x,+F(y-128*s),+F(72*s)),col||N,3,.2,'#fff')}
/* ستارة مسرح */
const CURT=(x,y,w,h)=>`M${x},${y} H${x+w} M${x},${y} Q${F(x+w*.14)},${F(y+h*.5)} ${x},${y+h} H${F(x+w*.2)} Q${F(x+w*.26)},${F(y+h*.4)} ${F(x+w*.34)},${y} M${x+w},${y} Q${F(x+w*.86)},${F(y+h*.5)} ${x+w},${y+h} H${F(x+w*.8)} Q${F(x+w*.74)},${F(y+h*.4)} ${F(x+w*.66)},${y} `;
/* شخص رافع إيديه (قبضتين): x,y أعلى الراس */
const MANUP=(x,y,h)=>{const r=h*.15;return CI(x,+F(y+r),+F(r))+`M${x},${F(y+2*r)} V${F(y+h*.66)} M${x},${F(y+h*.4)} L${F(x-h*.2)},${F(y+h*.12)} M${x},${F(y+h*.4)} L${F(x+h*.2)},${F(y+h*.12)} M${x},${F(y+h*.66)} l${F(-h*.14)},${F(h*.34)} M${x},${F(y+h*.66)} l${F(h*.14)},${F(h*.34)} `+CI(+F(x-h*.21),+F(y+h*.1),+F(h*.04))+CI(+F(x+h*.21),+F(y+h*.1),+F(h*.04))};
/* جلابية على شخص طوله h وراسه عند y */
const GAL=(x,y,h)=>`M${F(x-h*.1)},${F(y+h*.32)} h${F(h*.2)} l${F(h*.08)},${F(h*.58)} h${F(-h*.36)} Z `;
/* بندقية في إيد عسكري SOLD(x,y,h) */
const RIFLE=(x,y,h)=>`M${F(x+h*.1)},${F(y+h*.62)} L${F(x-h*.36)},${F(y+h*.22)} M${F(x+h*.06)},${F(y+h*.58)} l${F(h*.06)},${F(h*.1)} `;
/* ضمادة */
const BAND=(x,y,s=1)=>RR(+F(x-22*s),+F(y-9*s),+F(44*s),+F(18*s),+F(8*s))+`M${F(x-6*s)},${F(y-9*s)} v${F(18*s)} M${F(x+6*s)},${F(y-9*s)} v${F(18*s)} `;
/* منبّه */
const ALRM=(x,y,r)=>CLK(x,y,r)+`M${F(x-r*.9)},${F(y-r*.75)} a${F(r*.4)},${F(r*.4)} 0 0,1 ${F(r*.6)},${F(-r*.45)} M${F(x+r*.9)},${F(y-r*.75)} a${F(r*.4)},${F(r*.4)} 0 0,0 ${F(-r*.6)},${F(-r*.45)} M${F(x-r*.6)},${F(y+r*.85)} l-6,10 M${F(x+r*.6)},${F(y+r*.85)} l6,10 `;
/* راس من الجنب باصص يمين: x,y المركز */
const HEADS=(x,y,s=1)=>`M${F(x-30*s)},${F(y+50*s)} V${F(y+20*s)} Q${F(x-50*s)},${F(y-10*s)} ${F(x-40*s)},${F(y-40*s)} Q${F(x-20*s)},${F(y-80*s)} ${F(x+20*s)},${F(y-70*s)} Q${F(x+56*s)},${F(y-60*s)} ${F(x+52*s)},${F(y-20*s)} l${F(10*s)},${F(16*s)} l${F(-12*s)},${F(4*s)} v${F(14*s)} q${F(-6*s)},${F(10*s)} ${F(-26*s)},${F(6*s)} V${F(y+50*s)} `;
/* فقاعة فكرة */
const THINK=(x,y,w,h)=>EL(x,y,w,h)+CI(+F(x+w*.5),+F(y+h+12),8)+CI(+F(x+w*.7),+F(y+h+30),5);
/* كارت صغير مقلوب (ضهره) */
const BACKC=(x,y,w,h)=>RC(x,y,w,h)+`M${x+8},${y+8} L${x+w-8},${y+h-8} M${x+w-8},${y+8} L${x+8},${y+h-8} `;

/* ---------- إضافات L6B: من الدرس ٥ (الإيد بخمس صوابع، الخزنة ببابين، الوزارة المختلطة، الجيش المقلّص) ---------- */
const HF5=(x,y,s=1)=>[[-14,-28,-20,-68],[6,-32,10,-80],[24,-26,40,-68],[36,-10,66,-36],[-30,18,-56,44]].map(([a,b,c,d])=>[+F(x+a*s),+F(y+b*s),+F(x+c*s),+F(y+d*s)]);
const FTIP=(x,y,s,i,k)=>{const f=HF5(x,y,s)[i],dx=f[2]-f[0],dy=f[3]-f[1],l=Math.hypot(dx,dy);return [+F(f[2]+dx/l*k),+F(f[3]+dy/l*k)]};
function HANDF(o,x,y,s,dt){P(o,`M${F(x-120*s)},${F(y-22*s)} H${F(x-40*s)} V${F(y+22*s)} H${F(x-120*s)}`,FRN,4,.4,LFR);P(o+.15,EL(x,y,+F(40*s),+F(34*s)),FRN,4,.4,LFR);
 return HF5(x,y,s).map((f,i)=>{const m=IT.length;P(o+.3+i*(dt==null?.06:dt),`M${f[0]},${f[1]} L${f[2]},${f[3]}`,FRN,+F(11*s),.3);return m})}
function FGLOW(o,i,x,y,s,col){const f=HF5(x,y,s)[i],d=`M${f[0]},${f[1]} L${f[2]},${f[3]}`;P(o,d,col||GOLD,+F(26*s),.3);P(o+.12,d,FRN,+F(11*s),.2)}
const SAFE2=(x,y,w,h)=>RC(x,y,w,h)+RC(x+14,y+20,w/2-24,h-40)+RC(x+w/2+10,y+20,w/2-24,h-40)+CI(F(x+w/4),F(y+h/2),10)+CI(F(x+3*w/4),F(y+h/2),10)+`M${x+12},${y+h} v12 M${x+w-12},${y+h} v12 `;
function MIXT(t,x0,w,y,xs,h){P(t[0],TABLE(x0,y+h,w),BRN,4,.4);
 xs.forEach((x,i)=>{P(t[1]+i*.08,SIT(x,y,h),i<xs.length/2?N:FRN,3,.3);if(i<xs.length/2)P(t[1]+.1+i*.08,TARB(x,y+2,h/90),R,3,.2,'#E58A7F');else P(t[2]+(i-xs.length/2)*.08,HAT(x,y+3,h/110),N,3,.2,N)})}
const SOLDN=(x,y,n,h=60,g=34)=>PT(n).map(i=>MAN(x-i*g,y,h)+HELM(x-i*g,+F(y+h*.08),h/110)).join('');
const SHLD=(x,y,s=1)=>`M${F(x-40*s)},${F(y-50*s)} h${F(80*s)} v${F(40*s)} q0,${F(46*s)} ${F(-40*s)},${F(66*s)} q${F(-40*s)},${F(-20*s)} ${F(-40*s)},${F(-66*s)} Z `;
const SHCR=(x,y,s=1)=>`M${x},${F(y-52*s)} l${F(-10*s)},${F(24*s)} l${F(16*s)},${F(22*s)} l${F(-12*s)},${F(24*s)} l${F(8*s)},${F(48*s)} `;
const CHS=(x,y,s=1)=>`M${x},${y} V${F(y-78*s)} M${x},${F(y-38*s)} H${F(x+46*s)} V${y} M${F(x-6*s)},${F(y-78*s)} h${F(12*s)} `;

/* ---------- إضافات L6B: القلم والسيف ---------- */
/* قطعة بازل = قطاع من حلقة (r1 جوّه، r2 برّه، من زاوية a0 لـ a1) وفيها بروزة على الحافة a1 */
const PSEC=(x,y,r1,r2,a0,a1)=>{const p=(r,a)=>F(x+r*Math.cos(a))+','+F(y+r*Math.sin(a)),rm=(r1+r2)/2,k=(r2-r1)*.22,am=a1,kx=x+rm*Math.cos(am),ky=y+rm*Math.sin(am),nx=-Math.sin(am),ny=Math.cos(am);
 return `M${p(r1,a0)} L${p(r2,a0)} A${r2},${r2} 0 0,1 ${p(r2,a1)} L${p(rm+k,a1)} A${F(k)},${F(k)} 0 1,1 ${p(rm-k,a1)} L${p(r1,a1)} A${r1},${r1} 0 0,0 ${p(r1,a0)} Z `};
/* كاتل: x المنتصف، y القاعدة */
const KTL=(x,y,s=1)=>`M${F(x-34*s)},${y} q${F(-6*s)},${F(-44*s)} ${F(14*s)},${F(-54*s)} h${F(40*s)} q${F(20*s)},${F(10*s)} ${F(14*s)},${F(54*s)} Z M${F(x-16*s)},${F(y-54*s)} q${F(16*s)},${F(-24*s)} ${F(32*s)},0 M${F(x+30*s)},${F(y-30*s)} l${F(30*s)},${F(-26*s)} M${F(x-30*s)},${F(y-40*s)} q${F(-24*s)},${F(4*s)} ${F(-8*s)},${F(30*s)} `;
const FIRE=(x,y,s=1)=>FLAME(+F(x-16*s),y,.5*s)+FLAME(x,y,.7*s)+FLAME(+F(x+16*s),y,.5*s);
/* جاكيت: x المنتصف، y تحت */
const JKT=(x,y,s=1)=>`M${F(x-14*s)},${F(y-90*s)} l${F(-30*s)},${F(12*s)} l${F(-14*s)},${F(60*s)} l${F(14*s)},${F(4*s)} l${F(6*s)},${F(-30*s)} V${y} h${F(76*s)} V${F(y-44*s)} l${F(6*s)},${F(30*s)} l${F(14*s)},${F(-4*s)} l${F(-14*s)},${F(-60*s)} l${F(-30*s)},${F(-12*s)} l${F(-14*s)},${F(36*s)} Z M${x},${F(y-54*s)} V${y} `;
const TAPE=(x,y,w)=>RC(x,y,w,16)+PT(Math.floor(w/12)).map(i=>`M${x+6+i*12},${y} v${i%2?6:10} `).join('');
/* جوهرة بأضلاع: x المنتصف، y فوق */
const GEM=(x,y,s=1)=>`M${F(x-40*s)},${F(y+18*s)} L${F(x-24*s)},${y} H${F(x+24*s)} L${F(x+40*s)},${F(y+18*s)} L${x},${F(y+70*s)} Z M${F(x-40*s)},${F(y+18*s)} H${F(x+40*s)} M${F(x-24*s)},${y} L${F(x-12*s)},${F(y+18*s)} L${x},${y} L${F(x+12*s)},${F(y+18*s)} L${F(x+24*s)},${y} M${F(x-12*s)},${F(y+18*s)} L${x},${F(y+70*s)} L${F(x+12*s)},${F(y+18*s)} `;
/* فانوس رمضان: x المنتصف، y تحت */
const LANT=(x,y,s=1)=>`M${F(x-16*s)},${y} h${F(32*s)} l${F(8*s)},${F(-14*s)} V${F(y-50*s)} l${F(-24*s)},${F(-20*s)} l${F(-24*s)},${F(20*s)} V${F(y-14*s)} Z M${F(x-24*s)},${F(y-50*s)} h${F(48*s)} M${x},${F(y-70*s)} v${F(-12*s)} `+CI(x,+F(y-88*s),+F(6*s));
/* كنبة: x المنتصف، y الأرض */
const SOFA=(x,y,s=1)=>`M${F(x-80*s)},${y} V${F(y-50*s)} q${F(-14*s)},0 ${F(-14*s)},${F(-14*s)} q0,${F(-14*s)} ${F(14*s)},${F(-14*s)} q${F(10*s)},0 ${F(10*s)},${F(10*s)} V${F(y-70*s)} H${F(x+76*s)} V${F(y-68*s)} q0,${F(-10*s)} ${F(10*s)},${F(-10*s)} q${F(14*s)},0 ${F(14*s)},${F(14*s)} q0,${F(14*s)} ${F(-14*s)},${F(14*s)} V${y} Z M${F(x-70*s)},${F(y-30*s)} H${F(x+76*s)} `;
/* مدرّج جامعة: صفوف أقواس */
const HALL=(x,y,w,n=4)=>PT(n).map(i=>`M${F(x-w/2+i*12)},${F(y-i*22)} Q${x},${F(y-i*22+26)} ${F(x+w/2-i*12)},${F(y-i*22)} `).join('')+`M${F(x-24)},${y+30} h48 v-20 h-48 Z `;
/* ترابيزة مدوّرة: x,y المركز */
const RTBL=(x,y,a,b)=>EL(x,y,a,b)+`M${F(x-a*.6)},${F(y+b*.8)} v${F(b*1.6)} M${F(x+a*.6)},${F(y+b*.8)} v${F(b*1.6)} `;
const MFLAG=(x,y,s=1)=>`M${x},${y} v${F(-30*s)} h${F(18*s)} v${F(10*s)} h${F(-18*s)} `;
/* تحويلة سكة: سكة جاية من اليمين وبتتفرع لسكتين. x,y نقطة التفرع */
const RAIL=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a)*9,ny=Math.cos(a)*9,l=Math.hypot(x2-x1,y2-y1);let d=`M${F(x1+nx)},${F(y1+ny)} L${F(x2+nx)},${F(y2+ny)} M${F(x1-nx)},${F(y1-ny)} L${F(x2-nx)},${F(y2-ny)} `;
 for(let k=14;k<l;k+=22){const px=x1+Math.cos(a)*k,py=y1+Math.sin(a)*k;d+=`M${F(px+nx*1.6)},${F(py+ny*1.6)} L${F(px-nx*1.6)},${F(py-ny*1.6)} `}return d};
/* هلال */
const HILAL=(x,y,r)=>`M${x},${F(y-r)} A${r},${r} 0 1,0 ${x},${F(y+r)} A${F(r*.78)},${F(r*.78)} 0 1,1 ${x},${F(y-r)} Z `;
/* مفك */
const SCRW=(x,y,s=1)=>RR(+F(x-8*s),+F(y-40*s),+F(16*s),+F(34*s),+F(6*s))+`M${x},${F(y-6*s)} V${F(y+30*s)} M${F(x-4*s)},${F(y+30*s)} h${F(8*s)} `;
/* سبورة طباشير وشاشة */
const CHALK=(x,y,w,h)=>RC(x,y,w,h)+`M${x+12},${y+h*.35} q14,-8 28,0 t28,0 M${x+12},${y+h*.65} h${F(w*.5)} `;
const SCRN=(x,y,w,h)=>RR(x,y,w,h,8)+`M${F(x+w/2)},${y+h} v14 M${F(x+w/2-20)},${y+h+14} h40 `;
/* كرسي عسكري عالي على قاعدة */
const HCHAIR=(x,y,s=1)=>CHS(x,+F(y-40*s),s)+RC(+F(x-10*s),+F(y-40*s),+F(66*s),+F(40*s));
/* طربوش مايل */
const TARBR=(x,y,s,deg)=>{const r=RT(x,y,deg*Math.PI/180);return 'M'+[[-12,0],[-9,-18],[9,-18],[12,0]].map(([a,b])=>r(a*s,b*s)).join(' L')+' Z '};
/* ورقة شكوى */
const COMPL=(x,y,w,h)=>NOTE(x,y,w,h)+`M${x+w-14},${y+10} h-30 `;
/* مكنة بتطلّع موظفين: x,y مركز المكنة */
const MACHE=(x,y,s=1)=>RR(+F(x-60*s),+F(y-50*s),+F(120*s),+F(100*s),+F(12*s))+GEAR(x,y,+F(16*s))+`M${F(x-60*s)},${F(y+30*s)} h${F(-200*s)} M${F(x-60*s)},${F(y+46*s)} h${F(-200*s)} `;
/* نسخة كربون: ورقتين فوق بعض */
const CARB=(x,y,w,h)=>NOTE(x,y,w,h)+NOTE(x+18,y-14,w,h);
/* سيف مكسور */
const SWB2=(x,y,s=1)=>`M${x},${F(y-30*s)} l${F(-7*s)},${F(10*s)} V${F(y-4*s)} M${F(x+7*s)},${F(y-20*s)} V${F(y-4*s)} M${F(x-16*s)},${F(y-4*s)} h${F(32*s)} M${x},${F(y-4*s)} v${F(18*s)} M${F(x+14*s)},${F(y-56*s)} l${F(10*s)},${F(-34*s)} l${F(6*s)},${F(4*s)} l${F(-8*s)},${F(32*s)} Z `;
/* شجرة صغيرة بتلات فروع: x القاعدة، y الأرض. يرجع أطراف الفروع */
const TREE3=(x,y,s=1)=>({d:`M${x},${y} V${F(y-70*s)} M${x},${F(y-50*s)} L${F(x-50*s)},${F(y-100*s)} M${x},${F(y-70*s)} V${F(y-120*s)} M${x},${F(y-50*s)} L${F(x+50*s)},${F(y-100*s)} `,e:[[+F(x+60*s),+F(y-112*s)],[x,+F(y-136*s)],[+F(x-60*s),+F(y-112*s)]]});
/* خلية جاية: تنقل الكاميرا جوّه السطر نفسه (على كلمة) */
const NXAT=o=>{const r=Math.floor(CIX/3),k=CIX%3,c=r%2?2-k:k;CIX++;cell(c,r);camTo(o*OS,ox,oy,CW,CH)};

/* ---------- من محتوى L6B (helpers محلية اتنقلت هنا) ---------- */
const RD=(x1,y1,x2,y2,w=12)=>{const a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a)*w,ny=Math.cos(a)*w;return `M${F(x1+nx)},${F(y1+ny)} L${F(x2+nx)},${F(y2+ny)} M${F(x1-nx)},${F(y1-ny)} L${F(x2-nx)},${F(y2-ny)} `};
function FELL(o,x,y,h,col){P(o,MAN(x,y,h),col||N,3,.4);P(o+.15,GAL(x,y,h),col||N,3,.3,'#f4efe6')}
function BIGH(o1,o2,x,y,s){P(o1,RC(+F(x-14*s),+F(y+10*s),+F(14*s),+F(44*s)),KHK,3,.3,'#D8CFA0');P(o2,RC(x,+F(y+10*s),+F(14*s),+F(44*s)),N,3,.3,'#f4efe6');P(o2+.1,HAND(x,y,s),N,4,.3,SKIN)}
const SEAL82=(o,ts,x,y,r)=>{P(o,SEAL(x,y,r),R,4,.4,'#fff');const sz=Math.round(r*.5),d=sz*.62;DIG(ts,[x-1.5*d,x-.5*d,x+.5*d,x+1.5*d].map(v=>Math.round(v+d*.4)),y+Math.round(r*.2),'١٨٨٢',sz,R);W(ts[3]+.15,Math.round(x-2.3*d),y+Math.round(r*.2),'م',sz,R,'middle')};
const WOMAN=(x,y,h)=>{const r=h*.15;return CI(x,+F(y+r),+F(r))+`M${F(x-r*1.2)},${F(y+r*1.3)} Q${x},${F(y-r*.9)} ${F(x+r*1.2)},${F(y+r*1.3)} M${x},${F(y+2*r)} L${F(x-h*.22)},${F(y+h*.75)} H${F(x+h*.22)} Z M${F(x-h*.08)},${F(y+h*.75)} v${F(h*.25)} M${F(x+h*.08)},${F(y+h*.75)} v${F(h*.25)} `};

/* ---------- إضافات L6C ---------- */
/* سنة بأرقام: كل رقم على كلمته (ts بنفس ترتيب الأرقام)، و«م» بعدها. x = مركز أول رقم من اليمين؟ لأ: الأرقام من الشمال لليمين xs */
function YEAR(ts,x,y,sz,col,txt){const d=Math.round(sz*.62),n=txt.length,xs=PT(n).map(i=>Math.round(x+(i-(n-1)/2)*d));DIG(ts,xs,y,txt,sz,col);W(ts[ts.length-1]+.12,Math.round(xs[0]-d*.9),y,'م',sz,col,'middle')}
/* سعد زغلول: طربوش وشنب أبيض */
function SAAD(o,x,y,h,lab){const r=h*.15;P(o,MAN(x,y,h),N,3,.5);P(o+.15,TARB(x,y+2,h/90),R,3,.3,'#E58A7F');P(o+.25,`M${F(x-r*.75)},${F(y+r*1.45)} q${F(r*.375)},${F(-r*.35)} ${F(r*.75)},0 q${F(r*.375)},${F(-r*.35)} ${F(r*.75)},0 l${F(-r*.05)},${F(r*.25)} q${F(-r*.7)},${F(-r*.15)} ${F(-r*1.4)},0 Z`,GR,2,.2,'#fff');if(lab!==false)W(o+.2,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* محمد فريد: طربوش ودقن بيضا */
function FARID(o,x,y,h,lab){P(o,MAN(x,y,h),N,3,.5);P(o+.15,TARB(x,y+2,h/90),R,3,.3,'#E58A7F');P(o+.25,BEARDA(x,y,h,1),GR,2.5,.3,'#fff');if(lab!==false)W(o+.2,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* ست بطرحة: col لون الفستان، vf لون الطرحة */
function LADY(o,x,y,h,col,vf,lab){const r=h*.15;P(o,WOMAN(x,y,h),col,3,.5,null);P(o+.15,`M${F(x-r*1.35)},${F(y+r*2.2)} Q${F(x-r*1.5)},${F(y-r*.4)} ${x},${F(y-r*.3)} Q${F(x+r*1.5)},${F(y-r*.4)} ${F(x+r*1.35)},${F(y+r*2.2)} Q${x},${F(y+r*1.2)} ${F(x-r*1.35)},${F(y+r*2.2)} Z`,col,2.5,.3,vf||'#f4efe6');if(lab!==false)W(o+.2,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* إياح حتب: ست بتاج */
function IAH(o,x,y,h,lab){P(o,WOMAN(x,y,h),GD,3,.4);P(o+.15,PSCH(x,+F(y+h*.08),h/240),R,3,.3,'#fff');if(lab!==false)W(o+.2,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* إيد مصرية مفتوحة بـ n صوابع (كم جلابية جاي من اليمين). يرجع أطراف الصوابع من اليمين للشمال */
function EHAND(o,x,y,s,n,dt){n=n||4;P(o,`M${F(x+40*s)},${F(y-20*s)} H${F(x+130*s)} M${F(x+40*s)},${F(y+24*s)} H${F(x+130*s)}`,N,4,.4);P(o+.1,EL(x,y,+F(42*s),+F(34*s)),N,4,.4,SKIN);
 const tips=[];PT(n).forEach(i=>{const a=-Math.PI*(.2+.6*i/(n-1)),b=[+F(x+34*s*Math.cos(a)),+F(y+28*s*Math.sin(a))],e=[+F(x+92*s*Math.cos(a)),+F(y+86*s*Math.sin(a))];P(o+.25+i*(dt==null?.06:dt),`M${b[0]},${b[1]} L${e[0]},${e[1]}`,N,+F(12*s),.3);tips.push([+F(x+118*s*Math.cos(a)),+F(y+112*s*Math.sin(a))])});return tips}
/* صباع في الإيد البريطانية بيرتخي: k نسبة الارتخاء (٠–١). يخفي الصباع الأصلي (لو m) ويرسم صباع منحني أقصر */
function DROOP(o,i,x,y,s,k,m){const f=HF5(x,y,s)[i],dx=f[2]-f[0],dy=f[3]-f[1],a=.55+1.1*k,L=.8-.25*k,rx=dx*Math.cos(a)-dy*Math.sin(a),ry=dx*Math.sin(a)+dy*Math.cos(a);
 [].concat(m==null?[]:m).forEach(k=>IT[k].off=T0+o*OS);const mx=f[0]+dx*.45,my=f[1]+dy*.45;P(o,`M${f[0]},${f[1]} Q${F(mx)},${F(my)} ${F(f[0]+rx*L)},${F(f[1]+ry*L)}`,FRN,+F(11*s),.35);return IT.length-1}
/* نار كبيرة: x,y القاعدة */
const BFIRE=(x,y,s=1)=>FLAME(+F(x-34*s),y,1.1*s)+FLAME(x,y,1.7*s)+FLAME(+F(x+34*s),y,1.1*s)+FLAME(+F(x-16*s),y,1.3*s)+FLAME(+F(x+16*s),y,1.3*s);
/* جرنال مرفوع زي العلم: x العصاية، y الأرض */
const NFLAG=(x,y,s=1)=>`M${x},${y} V${F(y-150*s)} `+RC(+F(x-110*s),+F(y-150*s),+F(110*s),+F(70*s));
/* جامعة: مبنى بعمدان وقبة وسلالم. x المنتصف، y الأرض */
const UNIV=(x,y,s=1)=>`M${F(x-70*s)},${y} h${F(140*s)} M${F(x-62*s)},${F(y-8*s)} h${F(124*s)} M${F(x-56*s)},${F(y-16*s)} h${F(112*s)} `+[-44,-15,15,44].map(d=>`M${F(x+d*s)},${F(y-16*s)} V${F(y-70*s)} `).join('')+`M${F(x-60*s)},${F(y-70*s)} h${F(120*s)} v${F(-10*s)} h${F(-120*s)} Z M${F(x-34*s)},${F(y-80*s)} a${F(34*s)},${F(30*s)} 0 0,1 ${F(68*s)},0 M${x},${F(y-110*s)} v${F(-12*s)} `;
/* دايرة ناس بتوسع: دواير صغيرة على حلقة نص قطرها r */
const RINGP=(x,y,r,n)=>PT(n).map(i=>{const a=i*2*Math.PI/n;return CI(+F(x+r*Math.cos(a)),+F(y+r*Math.sin(a)),7)}).join('');
/* عامل بخوذة وشاكوش */
function WORKER(o,x,y,h,col){P(o,MAN(x,y,h),col||N,3,.4);P(o+.1,HELM(x,+F(y+h*.06),h/110),YD,3,.2,Y);P(o+.15,HAMM(+F(x+h*.2),+F(y+h*.5),h/120),BRN,3,.2)}
/* علم فيه هلال وصليب: x العصاية، y الأرض */
function HCFLAG(o,x,y,s){P(o,`M${x},${y} V${F(y-120*s)} `+RC(+F(x-110*s),+F(y-120*s),+F(110*s),+F(70*s)),G,4,.4,LGN);P(o+.15,HILAL(+F(x-74*s),+F(y-85*s),+F(18*s)),YD,3,.3,'#fff');P(o+.25,CROSS(+F(x-36*s),+F(y-106*s),.8*s),'#fff',5,.3)}
/* عربية بعجلة أو اتنين: x المنتصف، y تحت الجسم */
const CARB2=(x,y,s=1)=>`M${F(x-90*s)},${y} v${F(-34*s)} l${F(28*s)},${F(-30*s)} h${F(100*s)} l${F(28*s)},${F(30*s)} h${F(24*s)} v${F(34*s)} Z `;
/* شقة: باب ببرواز */
const APT=(x,y,s=1)=>RC(+F(x-60*s),+F(y-140*s),+F(120*s),+F(140*s))+RC(+F(x-30*s),+F(y-110*s),+F(60*s),+F(110*s))+CI(+F(x+18*s),+F(y-55*s),+F(5*s));
/* كومة ورق أفكار */
const PAPERS=(x,y,s=1)=>PT(4).map(i=>RC(+F(x-30*s+i*6*s),+F(y-30*s-i*12*s),+F(56*s),+F(30*s))).join('');
/* صفوف ناس منظمة ماشية لليسار: x أول صف، y أعلى الروس */
const MARCH=(x,y,rows,cols,h,g)=>PT(rows).map(r=>PT(cols).map(c=>MAN(x-c*g,y+r*(h*.45),h)).join('')).join('');
/* استمارة بعلامة */
const FORM=(x,y,w,h)=>RC(x,y,w,h)+PT(3).map(i=>RC(x+w-26,y+14+i*22,14,14)+`M${x+12},${y+21+i*22} h${w-50} `).join('');
/* لابتوب */
const LAPT=(x,y,s=1)=>RC(+F(x-36*s),+F(y-50*s),+F(72*s),+F(46*s))+`M${F(x-48*s)},${y} h${F(96*s)} l${F(-10*s)},${F(-4*s)} h${F(-76*s)} Z `;
/* علم مصر صغير (تلات شرايط): x العصاية، y الأرض */
function EFLAG(o,x,y,s){P(o,`M${x},${y} V${F(y-60*s)}`,N,3,.2);P(o+.05,RC(+F(x-48*s),+F(y-60*s),+F(48*s),+F(12*s)),R,2,.2,R);P(o+.1,RC(+F(x-48*s),+F(y-48*s),+F(48*s),+F(12*s)),GR,2,.2,'#fff');P(o+.15,RC(+F(x-48*s),+F(y-36*s),+F(48*s),+F(12*s)),N,2,.2,N)}
/* جواب (ظرف) */
const ENV=(x,y,w,h)=>RC(x,y,w,h)+`M${x},${y} L${F(x+w/2)},${F(y+h*.55)} L${x+w},${y} `;
/* مسطرة سطور رفيعة (تحفظات) */
const FINE=(x,y,w,n)=>PT(n).map(i=>`M${x},${y+i*8} h${i==n-1?F(w*.6):w} `).join('');

/* ---------- إضافات L7B: حلّة الضغط والنار الاجتماعية والاقتصادية والمقدمات ---------- */
const STM='#9fb3c2',ARM='#5d6b3a';
/* حلّة ضغط: x المنتصف، y قاعدة الحلّة. يرجع d (الجسم) و lid (الغطا) و v (نقطة الصفّارة) */
const POTB=(x,y,s=1)=>RR(+F(x-100*s),+F(y-110*s),+F(200*s),+F(110*s),+F(18*s))+`M${F(x-100*s)},${F(y-84*s)} h${F(-30*s)} M${F(x+100*s)},${F(y-84*s)} h${F(30*s)} `;
const POTL=(x,y,s=1)=>`M${F(x-108*s)},${F(y-110*s)} Q${x},${F(y-170*s)} ${F(x+108*s)},${F(y-110*s)} Z M${F(x-7*s)},${F(y-140*s)} v${F(-18*s)} h${F(14*s)} v${F(18*s)} `;
const POTV=(x,y,s=1)=>[x,+F(y-166*s)];
function POT(o,x,y,s,dt){P(o,POTB(x,y,s),N,4,.5,'#d7dde0');P(o+(dt==null?.25:dt),POTL(x,y,s),N,4,.4,'#bfc8cc')}
/* بوتاجاز/خط تحت الحلّة + تلات لهبات (مسارات منفصلة) */
const FLX=(x,s)=>[x+60*s,x,x-60*s].map(v=>+F(v));
const BURN=(x,y,s=1)=>`M${F(x-120*s)},${F(y+10*s)} h${F(240*s)} `;
function FL3(o,x,y,s,cols,dt){FLX(x,s).forEach((fx,i)=>P(o+i*(dt==null?.12:dt),FLAME(fx,+F(y+58*s),1.15*s)+FLAME(+F(fx-14*s),+F(y+58*s),.7*s)+FLAME(+F(fx+14*s),+F(y+58*s),.7*s),FLM,3,.3,(cols||[Y,Y,Y])[i]))}
/* بخار طالع: n خطوط متموجة من (x,y) لفوق */
const STEAM=(x,y,s=1,n=3)=>PT(n).map(i=>{const xx=x+(i-(n-1)/2)*22*s;return `M${F(xx)},${y} q${F(-12*s)},${F(-14*s)} 0,${F(-28*s)} q${F(12*s)},${F(-14*s)} 0,${F(-28*s)} q${F(-12*s)},${F(-14*s)} 0,${F(-28*s)} `}).join('');
/* علامات صفير حوالين الصفّارة */
const WHIS=(x,y,s=1)=>`M${F(x-16*s)},${F(y-6*s)} l${F(-18*s)},${F(-10*s)} M${F(x+16*s)},${F(y-6*s)} l${F(18*s)},${F(-10*s)} M${F(x-14*s)},${F(y+6*s)} l${F(-22*s)},${F(2*s)} M${F(x+14*s)},${F(y+6*s)} l${F(22*s)},${F(2*s)} `;
/* رجّة: خطوط صغيرة جنب حاجة */
const SHAKE=(x,y,h)=>`M${x-8},${y} q-6,${h/4} 0,${h/2} q6,${h/4} 0,${h/2} M${x+8},${y} q6,${h/4} 0,${h/2} q-6,${h/4} 0,${h/2} `;
/* دبابة باصة لليسار: x المنتصف، y الأرض */
const TANK=(x,y,s=1)=>RR(+F(x-92*s),+F(y-30*s),+F(184*s),+F(30*s),+F(15*s))+PT(5).map(i=>CI(+F(x-68*s+i*34*s),+F(y-15*s),+F(9*s))).join('')+`M${F(x-84*s)},${F(y-30*s)} L${F(x-70*s)},${F(y-56*s)} H${F(x+74*s)} L${F(x+86*s)},${F(y-30*s)} `+RR(+F(x-38*s),+F(y-84*s),+F(76*s),+F(28*s),+F(10*s))+`M${F(x-38*s)},${F(y-74*s)} h${F(-96*s)} v${F(8*s)} h${F(96*s)} `;
/* كاب ظابط فوق راس MAN(x,y,h) */
const KAP=(x,y,h)=>{const r=h*.15;return `M${F(x-r*1.3)},${F(y+r*.55)} h${F(r*2.6)} M${F(x-r*1.05)},${F(y+r*.55)} Q${F(x-r*1.2)},${F(y-r*.6)} ${x},${F(y-r*.55)} Q${F(x+r*1.2)},${F(y-r*.6)} ${F(x+r*1.05)},${F(y+r*.55)} Z `};
const MUST=(x,y,h)=>{const r=h*.15;return `M${F(x-r*.6)},${F(y+r*1.4)} q${F(r*.3)},${F(-r*.25)} ${F(r*.6)},0 q${F(r*.3)},${F(-r*.25)} ${F(r*.6)},0 `};
/* ظابط بكاب: lab = «رسم تخيّلي» */
function OFFR(o,x,y,h,lab,col){P(o,MAN(x,y,h),col||KHK,3,.4);P(o+.12,KAP(x,y,h),col||KHK,3,.25,'#D8CFA0');if(lab)W(o+.2,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* صف ضباط بكابات: x أول واحد (يمين)، g المسافة */
const OFFQ=(x,y,n,h,g)=>PT(n).map(i=>MAN(x-i*g,y,h)).join('');
const OFFK=(x,y,n,h,g)=>PT(n).map(i=>KAP(x-i*g,y,h)).join('');
function OFFRow(o,x,y,n,h,g){P(o,OFFQ(x,y,n,h,g),KHK,3,.4);P(o+.15,OFFK(x,y,n,h,g),KHK,2.5,.25,'#D8CFA0')}
/* اللواء محمد نجيب: ظابط بكاب وشنب + رسم تخيّلي */
function NAGUIB(o,x,y,h,lab){OFFR(o,x,y,h,lab);P(o+.25,MUST(x,y,h),N,3,.2);P(o+.3,`M${F(x-h*.08)},${F(y+h*.42)} l${F(h*.06)},${F(h*.04)} l${F(h*.06)},${F(-h*.04)} `,YD,3,.2)}
/* الملك فاروق: تاج صغير وشنب ونضارة + رسم تخيّلي */
function FAROUK(o,x,y,h,lab){const r=h*.15;P(o,MAN(x,y,h),N,3,.4);P(o+.12,CROWN(x,+F(y+r*.2),r/60),YD,3,.25,Y);P(o+.22,MUST(x,y,h),N,3,.2);P(o+.26,GLAS(x,+F(y+r*.95),+F(r/16)),N,2,.2);if(lab!==false)W(o+.2,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* مصطفى النحاس: طربوش + رسم تخيّلي */
function NAHHAS(o,x,y,h,lab){P(o,MAN(x,y,h),N,3,.4);P(o+.12,TARB(x,y+2,h/90),R,3,.25,'#E58A7F');if(lab!==false)W(o+.2,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* تابلوه عربية: x,y الركن الشمال فوق. يرجع {d, L:[مراكز اللمبات من اليمين]} */
const DASHB=(x,y,w,h,n)=>{const g=w/n;return {d:RR(x,y,w,h,+F(h*.4))+`M${F(x+w*.5-36)},${y+h} l-10,22 h92 l-10,-22 `,L:PT(n).map(i=>[+F(x+w-g*(i+.5)),+F(y+h/2)])}};
const LAMPR=+0;
function LAMPL(o,c,r,on){P(o,CI(c[0],c[1],r),on?R:GR,3,.25,on?R:'#e9ecee');if(on)P(o+.1,RAYS(c[0],c[1],r+4,r+12,8),R,2,.2)}
/* سلّم: x,y تحت الشمال، w العرض، h الطول، n الدرجات، br درجات مكسورة (أرقام) */
const LADD=(x,y,w,h,n,br=[])=>{let d=`M${x},${y} v${-h} M${x+w},${y} v${-h} `;PT(n).forEach(i=>{const yy=F(y-h*(i+.5)/n);d+=br.includes(i)?`M${x},${yy} h${F(w*.3)} l4,6 M${x+w},${yy} h${F(-w*.3)} l-4,-6 `:`M${x},${yy} h${w} `});return d};
/* دايرة مليانة نقط: يرجع {d, g:[مكان النقطة الدهبي]} */
const DOTC=(x,y,r,sp=16)=>{let d='';for(let i=-r;i<=r;i+=sp)for(let j=-r;j<=r;j+=sp)if(i*i+j*j<(r-8)*(r-8)&&!(i==0&&j==0))d+=CI(x+i,y+j,2.5);return d};
/* وش: k<0 زعلان */
const FACE=(x,y,r,k=-1)=>CI(x,y,r)+CI(+F(x-r*.35),+F(y-r*.2),+F(r*.08))+CI(+F(x+r*.35),+F(y-r*.2),+F(r*.08))+`M${F(x-r*.4)},${F(y+r*.45)} q${F(r*.4)},${F(k*r*.3)} ${F(r*.8)},0 `+(k<0?`M${F(x-r*.55)},${F(y-r*.5)} l${F(r*.3)},${F(r*.1)} M${F(x+r*.55)},${F(y-r*.5)} l${F(-r*.3)},${F(r*.1)} `:'');
/* كومة فلوس (عملات فوق بعض) */
const COINS=(x,y,n=4,r=14)=>PT(n).map(i=>EL(x+(i%2?4:-4),y-i*9,r,r*.42)).join('')+`M${x-r-4},${y} v${-(n-1)*9} M${x+r+4},${y} v${-(n-1)*9} `;
/* شنطة فلوس */
const MBAG=(x,y,s=1)=>`M${F(x-22*s)},${y} q${F(-10*s)},${F(-30*s)} ${F(10*s)},${F(-42*s)} l${F(-6*s)},${F(-10*s)} h${F(36*s)} l${F(-6*s)},${F(10*s)} q${F(20*s)},${F(12*s)} ${F(10*s)},${F(42*s)} Z `;
/* ملعب من فوق (FIELD) + طلبة كدواير: يرجع مراكز */
/* فصل: صفوف ديسكات من فوق. x,y الركن الشمال فوق. يرجع مراكز الديسكات [صف][عمود] (الصف ٠ = قدام = فوق) */
const CLASSD=(x,y,rows,cols,gx,gy)=>{let d='',c=[];PT(rows).forEach(r=>{c.push([]);PT(cols).forEach(k=>{const cx=x+k*gx,cy=y+r*gy;d+=RC(cx-18,cy-8,36,16);c[r].push([cx,cy])})});return {d,c}};
/* شبكة أمان: مستطيل شبك، ومقطوعة في النص لو cut */
const NETS=(x,y,w,h,cut)=>{let d='';PT(5).forEach(i=>{const yy=F(y+h*i/4);d+=cut?`M${x},${yy} h${F(w*.42)} M${F(x+w*.58)},${yy} H${x+w} `:`M${x},${yy} h${w} `});PT(7).forEach(i=>{const xx=F(x+w*i/6);if(!(cut&&i==3))d+=`M${xx},${y} v${h} `});return d};
/* مستشفى صغير بصليب */
const HOSP=(x,y,s=1)=>RC(+F(x-40*s),+F(y-60*s),+F(80*s),+F(60*s))+`M${x},${F(y-48*s)} v${F(24*s)} M${F(x-12*s)},${F(y-36*s)} h${F(24*s)} M${F(x-10*s)},${y} v${F(-18*s)} h${F(20*s)} v${F(18*s)} `;
/* ورقة مرتب صغيرة */
const PAYS=(x,y,w,h)=>RC(x,y,w,h)+`M${x+6},${y+10} h${w-12} `+CI(x+w/2,y+h*.65,Math.min(w,h)*.12);
/* ميزان صغير: x مركز، y الرافعة، w نص الطول، t ميل (موجب = الشمال أخفض) */
const SBAL=(x,y,w,t)=>{const lx=x-w,ly=y+t,rx=x+w,ry=y-t,pan=(ex,ey)=>`M${ex},${ey} L${ex-22},${ey+34} M${ex},${ey} L${ex+22},${ey+34} M${ex-26},${ey+34} q26,18 52,0 Z`;
 return {post:`M${x},${y} V${y+80} M${x-26},${y+80} h52`,beam:`M${lx},${ly} L${rx},${ry}`,pl:pan(lx,ly),pr:pan(rx,ry),L:[lx,ly+34],R:[rx,ry+34]}};
/* قميص صغير وسهم */
/* علم بريطاني: x,y الركن الشمال فوق */
const UJ=(x,y,w,h)=>RC(x,y,w,h)+`M${x},${y} L${x+w},${y+h} M${x+w},${y} L${x},${y+h} M${F(x+w/2)},${y} v${h} M${x},${F(y+h/2)} h${w} `;
function UJF(o,x,y,s){P(o,`M${x},${y} V${F(y-90*s)}`,N,3,.2);P(o+.08,UJ(+F(x-50*s),+F(y-90*s),+F(50*s),+F(32*s)),FRN,2.5,.3,LFR)}
/* قاعدة عسكرية: سور ومبنى */
const BASE=(x,y,w,h)=>RC(x-w/2,y-h,w,h)+RC(x-w*.18,y-h*.55,w*.36,h*.55)+`M${x-w/2-10},${y} h${w+20} `;
/* فدائي بشال على وشه وبندقية */
function FEDA(o,x,y,h,col){const r=h*.15;P(o,MAN(x,y,h),col||N,3,.4);P(o+.12,`M${F(x-r*1.05)},${F(y+r*.95)} h${F(r*2.1)} v${F(r*.75)} q${F(-r*1.05)},${F(r*.6)} ${F(-r*2.1)},0 Z`,GD,2,.2,'#cfe3d6');P(o+.2,RIFLE(x,y,h),BRN,4,.25)}
/* نيشان: x,y مركز الدايرة */
const MEDAL=(x,y,r)=>`M${F(x-r*.7)},${F(y-r*2.2)} L${x},${F(y-r)} L${F(x+r*.7)},${F(y-r*2.2)} `+CI(x,y,r)+STAR(x,y,+F(r*.6));
/* وردة */
const FLWR=(x,y,s=1)=>`M${x},${y} v${F(-30*s)} `+PT(5).map(i=>{const a=i*Math.PI*2/5-Math.PI/2;return CI(+F(x+8*s*Math.cos(a)),+F(y-38*s+8*s*Math.sin(a)),+F(6*s))}).join('');
/* تكييف */
const ACU=(x,y,w,h)=>RR(x,y,w,h,8)+PT(3).map(i=>`M${x+12},${F(y+h*.45+i*8)} h${w-24} `).join('');
/* ريموت */
const REMOTE=(x,y,s=1)=>RR(+F(x-14*s),+F(y-60*s),+F(28*s),+F(60*s),+F(8*s))+CI(x,+F(y-46*s),+F(5*s))+PT(3).map(i=>RC(+F(x-8*s),+F(y-32*s+i*9*s),+F(16*s),+F(5*s))).join('');
/* تليفزيون */
const TVS=(x,y,w,h)=>RR(x,y,w,h,8)+RC(x+10,y+10,w-20,h-20)+`M${F(x+w*.4)},${y+h} l-10,14 M${F(x+w*.6)},${y+h} l10,14 `;
/* كرسي مقلوب على جنبه */
const CHFL=(x,y,s=1)=>`M${x},${y} H${F(x+78*s)} M${F(x+38*s)},${y} V${F(y-46*s)} H${x} V${y} `;
/* عمود مايل وسنادة */
const PILLR=(x,y,h,deg)=>{const r=RT(x,y,deg*Math.PI/180);return 'M'+[[-14,0],[-14,-h],[14,-h],[14,0]].map(([a,b])=>r(a,b)).join(' L')+' Z '};
/* بيوت عشوائية متلزّقة */
const SLUM=(x,y,n,w=26)=>PT(n).map(i=>{const xx=x+i*(w-4),hh=24+(i*13)%22;return RC(xx,y-hh-(i%2)*8,w,hh+(i%2)*8)}).join('');
/* شهادة بمادة واحدة */
const CERT=(x,y,w,h)=>RC(x,y,w,h)+`M${x+12},${y+22} h${w-24} M${x+12},${y+44} h${F((w-24)*.5)} `;
/* وش بسكوتة متفتتة */
const BISC=(x,y,r)=>RR(x-r,y-r*.7,2*r,r*1.4,r*.3)+PT(4).map(i=>CI(+F(x-r*.5+i*r*.33),+F(y-r*.2+(i%2)*r*.35),2.5)).join('');
const CRUMB=(x,y,r)=>PT(6).map(i=>CI(+F(x-r+i*r*.4),+F(y+(i%3)*6),+F(3+(i%2)*2))).join('');
/* نتيجة حيطة بأوراق بتتقلب */
const CALW=(x,y,w,h)=>RC(x,y,w,h)+`M${x},${y+18} h${w} M${x+w*.3},${y-8} v14 M${x+w*.7},${y-8} v14 `;
/* سحابة غامقة */
/* قطر على قضبان */
/* تاب بعنوان الكتاب: الإطار على أول كلمة، والكلام بيتكتب كلمة بكلمة جوّاه، والصفحة في الآخر */
function TABS(x,y,w,text,pg,sz,o={}){sz=sz||19;const ts=FIND(text,o.n);P(ts[0]-.05,RC(x,y,w,40),BRN,3,.4,CREAM);SAYW(x+w-12,y+28,sz,N,text,Object.assign({w:w-24-(pg?60:0)},o));if(pg)WC(ts[ts.length-1]+.2,pg,GR,16)}
/* سهم خريطة التشبيه (أخضر متقطع) */
const MAPA=(o,x1,y1,x2,y2)=>{P(o,ARW(x1,y1,x2,y2,10),G,3,.3)};

/* ---------- إضافات L7A: حلّة الضغط، والدبابة، والقصر، والضباط، والبسكوتة ---------- */
const STL='#5D6D7E',LST='#E5E8EB',OLV='#556B2F',LOL='#E3E8D3';
/* حلّة ضغط: x المنتصف، y القاعدة. يرجع {d, v:[x,y] مكان الصفّارة} */
const COOK=(x,y,s=1)=>({d:`M${F(x-80*s)},${F(y-90*s)} V${F(y-12*s)} q0,${F(12*s)} ${F(12*s)},${F(12*s)} H${F(x+68*s)} q${F(12*s)},0 ${F(12*s)},${F(-12*s)} V${F(y-90*s)} Z M${F(x-88*s)},${F(y-90*s)} Q${x},${F(y-130*s)} ${F(x+88*s)},${F(y-90*s)} Z M${F(x-80*s)},${F(y-100*s)} h${F(-80*s)} v${F(14*s)} h${F(80*s)} M${F(x+80*s)},${F(y-60*s)} h${F(30*s)} M${F(x-9*s)},${F(y-112*s)} v${F(-20*s)} h${F(18*s)} v${F(20*s)} `,v:[x,+F(y-132*s)]});
/* بوتاجاز: عين ولهب. x المنتصف، y الأرض */
const STOVE=(x,y,w)=>RC(x-w/2,y,w,40)+CI(x-w/4,y+20,7)+CI(x+w/4,y+20,7)+`M${x-w/2+14},${y} v-8 h${w-28} v8 `;
/* بخار طالع */
/* دبابة باصّة لليسار: x المنتصف، y الأرض */
/* قصر: x الطرف الشمال، y القاعدة */
const PALACE=(x,y,w,h)=>RC(x,y-h,w,h)+RC(x+w*.36,y-h-34,w*.28,34)+`M${F(x+w*.5-26)},${y-h-34} Q${F(x+w*.5)},${y-h-70} ${F(x+w*.5+26)},${y-h-34} `+PT(Math.max(3,Math.floor(w/46))).map(i=>RC(F(x+14+i*46),F(y-h+16),20,26)+RC(F(x+14+i*46),F(y-h*.45),20,26)).join('')+`M${F(x+w*.5-16)},${y} v-40 h32 v40 `;
const FENCE=(x,y,w)=>`M${x},${y} h${w} M${x},${y-30} h${w} `+PT(Math.floor(w/16)+1).map(i=>`M${x+i*16},${y} v-40 `).join('');
/* كاب ضابط فوق راس MAN(x,y,h) */
const KAB=(x,y,h)=>{const r=h*.15;return `M${F(x-r*1.05)},${F(y+r*.3)} Q${F(x-r*1.6)},${F(y-r*.9)} ${x},${F(y-r*.7)} Q${F(x+r*1.6)},${F(y-r*.9)} ${F(x+r*1.05)},${F(y+r*.3)} Z M${F(x-r*1.05)},${F(y+r*.3)} q${F(r*1.05)},${F(r*.6)} ${F(r*2.1)},0 `};
/* ضابط بكاب (مجموعة من غير أسامي) */
function OFF(o,x,y,h,col){P(o,MAN(x,y,h),col||OLV,4,.4);P(o+.12,KAB(x,y,h),col||OLV,3,.25,LOL)}
/* جمال عبد الناصر: بدلة ضابط وكاب وشنب + «رسم تخيّلي» */
function NASR(o,x,y,h,lab){P(o,MAN(x,y,h),OLV,4,.5);P(o+.15,KAB(x,y,h),OLV,3,.3,LOL);P(o+.25,MUST(x,y,h),N,3,.2);
 P(o+.3,`M${F(x-h*.16)},${F(y+h*.36)} h${F(h*.1)} M${F(x+h*.06)},${F(y+h*.36)} h${F(h*.1)}`,YD,4,.2);if(lab!==false)W(o+.3,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* الملك: تاج + «رسم تخيّلي» */
function KING(o,x,y,h,lab){P(o,MAN(x,y,h),PUR,4,.5);P(o+.15,HG(x,y,h,'c'),YD,3,.3,Y);P(o+.25,GLAS(x,+F(y+h*.14),h/170),N,2,.2);if(lab!==false)W(o+.3,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* مصطفى النحاس: طربوش وشنب + «رسم تخيّلي» */
function NAHH(o,x,y,h,lab){FIGX(o,x,y,h,'kam',N,lab)}
/* راجل بقبعة إنجليزي (بريطانيا) */
function BRIT(o,x,y,h){P(o,MAN(x,y,h),FRN,4,.4);P(o+.12,HAT(x,+F(y+h*.04),h/110),N,3,.2,N)}
/* بسكوتة سليمة / متفتتة: x,y المركز */
const BISCB=(x,y,s=1)=>`M${F(x-50*s)},${F(y-32*s)} h${F(40*s)} l${F(-8*s)},${F(30*s)} l${F(10*s)},${F(34*s)} h${F(-42*s)} Z M${F(x+4*s)},${F(y-36*s)} h${F(50*s)} v${F(30*s)} l${F(-24*s)},${F(6*s)} l${F(-30*s)},${F(-8*s)} Z M${F(x+6*s)},${F(y+6*s)} l${F(24*s)},${F(-2*s)} l${F(22*s)},${F(8*s)} v${F(24*s)} h${F(-40*s)} Z `+[[-62,40],[-20,46],[64,44],[40,-48],[-34,-46]].map(([a,b])=>CI(+F(x+a*s),+F(y+b*s),+F(3.5*s))).join('');
/* تكييف على الحيطة */
/* ضرس */
const TOOTH=(x,y,s=1)=>`M${F(x-24*s)},${F(y-30*s)} q${F(12*s)},${F(-10*s)} ${F(24*s)},0 q${F(12*s)},${F(-10*s)} ${F(24*s)},0 q${F(4*s)},${F(30*s)} ${F(-6*s)},${F(40*s)} l${F(-4*s)},${F(34*s)} l${F(-8*s)},${F(-24*s)} l${F(-8*s)},${F(24*s)} l${F(-4*s)},${F(-34*s)} q${F(-10*s)},${F(-10*s)} ${F(-6*s)},${F(-40*s)} Z `;
/* كماشة طالعة لفوق: x,y المسكة */
const PLIER=(x,y,s=1)=>`M${F(x-8*s)},${y} L${F(x-3*s)},${F(y-50*s)} L${F(x-10*s)},${F(y-70*s)} M${F(x+8*s)},${y} L${F(x+3*s)},${F(y-50*s)} L${F(x+10*s)},${F(y-70*s)} `+CI(x,+F(y-50*s),+F(4*s));
/* علبة مسكّن */
const PILLS=(x,y,s=1)=>RR(+F(x-26*s),+F(y-40*s),+F(52*s),+F(40*s),+F(6*s))+PLUS(x,+F(y-20*s),+F(10*s));
/* مفتاح ربط */
const WRENCH=(x,y,s=1)=>`M${F(x-50*s)},${F(y-6*s)} H${F(x+30*s)} M${F(x-50*s)},${F(y+6*s)} H${F(x+30*s)} M${F(x+30*s)},${F(y-6*s)} l${F(8*s)},${F(-12*s)} h${F(18*s)} l${F(-10*s)},${F(14*s)} l${F(10*s)},${F(10*s)} h${F(-18*s)} l${F(-8*s)},${F(-12*s)} `+CI(+F(x-50*s),y,+F(10*s));
/* جزمة مقطوعة: x الكعب، y الأرض */
const SHOE=(x,y,s=1)=>`M${x},${y} V${F(y-30*s)} h${F(24*s)} q${F(4*s)},${F(16*s)} ${F(30*s)},${F(18*s)} q${F(14*s)},${F(2*s)} ${F(14*s)},${F(12*s)} Z `+CI(+F(x+40*s),+F(y-8*s),+F(4*s));
/* كورة */
const BALL=(x,y,r)=>CI(x,y,r)+`M${F(x-r*.3)},${F(y-r*.4)} l${F(r*.3)},${F(-r*.2)} l${F(r*.3)},${F(r*.2)} l${F(-r*.1)},${F(r*.35)} h${F(-r*.4)} Z `;
/* خريطة فاضية متطبّقة */
const MAPE=(x,y,w,h)=>`M${x},${y} l${F(w/3)},-10 l${F(w/3)},10 l${F(w/3)},-10 v${h} l${F(-w/3)},10 l${F(-w/3)},-10 l${F(-w/3)},10 Z M${F(x+w/3)},${y-10} v${h} M${F(x+2*w/3)},${y} v${h} `;
/* بندقية قديمة مكسورة */
const RIFB=(x,y,s=1)=>`M${x},${y} l${F(-40*s)},${F(-10*s)} l${F(-6*s)},${F(12*s)} l${F(40*s)},${F(8*s)} Z M${F(x+10*s)},${F(y-6*s)} l${F(60*s)},${F(-24*s)} M${F(x+16*s)},${F(y+2*s)} l${F(30*s)},${F(-12*s)} `;
/* كاب واقع (مقلوب) */
const CAPF=(x,y,s=1)=>`M${F(x-24*s)},${y} Q${x},${F(y+14*s)} ${F(x+24*s)},${y} Q${F(x+30*s)},${F(y-22*s)} ${x},${F(y-18*s)} Q${F(x-30*s)},${F(y-22*s)} ${F(x-24*s)},${y} Z M${F(x+20*s)},${F(y+2*s)} l${F(18*s)},${F(8*s)} `;
/* قلب مكسور */
const HEARTB=(x,y,s=1)=>HEART(x,y,s)+`M${x},${F(y-18*s)} l${F(-6*s)},${F(10*s)} l${F(8*s)},${F(8*s)} l${F(-4*s)},${F(12*s)} `;
/* علم حزب دبلان */
const FLAGW=(x,y,s=1)=>`M${x},${y} V${F(y-56*s)} q${F(-14*s)},${F(6*s)} ${F(-20*s)},${F(30*s)} q${F(10*s)},${F(-10*s)} ${F(20*s)},${F(-14*s)} `;
/* ترابيزة مقلوبة */
const TABLEX=(x,y,w)=>`M${x},${y-46} h${w} M${x+14},${y-46} v46 M${x+w-14},${y-46} v46 `;
/* قيد حديد */
const CUFF=(x,y,r)=>CI(x-r*1.3,y,r)+CI(x+r*1.3,y,r)+`M${F(x-r*.3)},${y} h${F(r*.6)} `;
/* عود كبريت والع */
const MATCH=(x,y,s=1)=>`M${x},${y} l${F(30*s)},${F(-60*s)} `+CI(+F(x+32*s),+F(y-64*s),+F(5*s));
/* ظرف فلوس */
/* كوباية شاي */
const CUPT=(x,y,s=1)=>`M${F(x-12*s)},${F(y-30*s)} l${F(4*s)},${F(30*s)} h${F(16*s)} l${F(4*s)},${F(-30*s)} Z `+SMOKE(x,+F(y-36*s),.5*s);
/* شبّاك */
const WIN=(x,y,w,h)=>RC(x,y,w,h)+`M${F(x+w/2)},${y} v${h} M${x},${F(y+h/2)} h${w} `;
/* سطر شخبطة رمادي (سطر مكتوب صغير) */
const SCRB=(x,y,w)=>`M${x},${y} h${-w} `;
/* خط زمني بشرط */
const TL=(x1,x2,y)=>`M${x1},${y} H${x2} M${x1},${y-8} v16 M${x2},${y-8} v16 `;
/* كاميرا الآخر: الورقة كلها */
const ENDCAM=rows=>{const h=rows*CH+1600,w=h*16/9;camTo(LD-.35,Math.round(1.5*CW-w/2),-200,Math.round(w),h,2.6)};

/* ---------- من شرايح L7B ---------- */
const PGT=(o,x,y,pg)=>{P(o,RC(x,y,96,40),BRN,3,.4,CREAM);W(o+.15,x+48,y+28,pg||'ص٧٦',19,GR,'middle')};
function CLASSV(t,x0,y,s){const xs=PT(4).map(i=>+F(x0-70*s-i*100*s)),h=+F(56*s);
 P(t[0],RC(x0-6,+F(y-80*s),12,+F(70*s)),GD,3,.3,'#2f5d45');
 P(t[0]+.1,`M${x0-8},${F(y-84*s)} L${F(xs[2]-20*s)},${F(y+44*s)} H${x0-8} Z`,YD,1,.3,'rgba(245,190,50,.22)');
 P(t[1],xs.slice(0,3).map(x=>SIT(x,+F(y-30*s),h)+DESK(+F(x+10*s),+F(y+6*s),+F(40*s))).join(''),N,2.5,.4);
 P(t[2],RC(+F(xs[3]-46*s),+F(y-48*s),+F(100*s),+F(100*s)),GR,1,.3,'#c9cfd2');
 P(t[2]+.1,SIT(xs[3],+F(y-30*s),h)+DESK(+F(xs[3]+10*s),+F(y+6*s),+F(40*s)),N,2.5,.3);return [xs[3],+F(y-30*s)]}
function DASH5(o,x,y,w,h,r){const b=DASHB(x,y,w,h,5);P(o,b.d,N,4,.4,'#33414d');P(o+.15,b.L.map(c=>CI(c[0],c[1],r)).join(''),GR,3,.3,'#5b6873');return b.L}
const LIT=(o,c,r)=>LAMPL(o,c,r,true);
const OFFL=(o,c,r)=>P(o,CI(c[0],c[1],r+2),GR,3,.25,'#5b6873');
const FACTS=(o,x,y,s,weak)=>{P(o,FACT(x,y,s),BRN,3,.4,PAP);P(o+.15,SMOKE(+F(x+44*s),+F(y-100*s),weak?.5*s:1.1*s),weak?GHO:GR,weak?2:4,.3)};
function CANMAP(o,x,y,s,dt){P(o,EGO(x,y,s),N,3,.5,SAND);const c=CANP(x,y,s);P(o+(dt||.3),`M${c.a[0]},${c.a[1]} L${c.b[0]},${c.b[1]}`,BLU,6,.4);return c}
const CLUB=(x,y,w,h)=>RC(x,y+40,w,h-40)+`M${x-10},${y+40} L${x+w/2},${y} L${x+w+10},${y+40} Z `+RC(x+w/2-16,y+h-46,32,46);
const PSTN=(x,y,s=1)=>RC(+F(x-90*s),+F(y-110*s),+F(180*s),+F(110*s))+RC(+F(x-60*s),+F(y-138*s),+F(120*s),+F(28*s))+RC(+F(x-16*s),+F(y-50*s),+F(32*s),+F(50*s))+[-60,-30,30,60].map(d=>RC(+F(x+d*s-9*s),+F(y-90*s),+F(18*s),+F(22*s))).join('');
function STATION(o,x,y,s){P(o,PSTN(x,y,s),N,3,.5,'#e8edf2');EFLAG(o+.2,+F(x+20*s),+F(y-138*s),.9*s)}
function FSTREET(o,x,y,s,fire){P(o,BLDG(x,y,[80*s,64*s],46*s)+BLDG(+F(x-110*s),y,[70*s,56*s,40*s],38*s)+BLDG(+F(x+110*s),y,[60*s],60*s)+`M${F(x-180*s)},${y} H${F(x+170*s)}`,N,3,.5,'#fff');
 if(fire!=null)P(fire,BFIRE(x,+F(y-90*s),.8*s)+BFIRE(+F(x-110*s),+F(y-110*s),.6*s)+BFIRE(+F(x+110*s),+F(y-58*s),.6*s),FLM,3,.4,Y)}
const IC4=[(x,y,s)=>CROWNR(x,y,.4*s,-12),(x,y,s)=>`M${F(x-16*s)},${F(y+30*s)} v${F(-80*s)} M${F(x+16*s)},${F(y+30*s)} v${F(-80*s)} M${F(x-16*s)},${F(y+14*s)} h${F(32*s)} M${F(x-16*s)},${F(y-34*s)} h${F(32*s)} M${F(x-16*s)},${F(y-10*s)} h8 l3,5 M${F(x+16*s)},${F(y-10*s)} h-8 l-3,-5 `,(x,y,s)=>HAT(x,y,1.2*s),(x,y,s)=>ACU(+F(x-40*s),+F(y-40*s),+F(80*s),+F(40*s))];
const ICC=[YD,BRN,N,BLU],ICF=[Y,null,N,'#fff'];

/* ---------- إضافات L9B: ملعب المدرسة، والشلة الغريبة (فرنسا أزرق، إيطاليا برتقاني)، والفصل، والزعماء (رسم تخيّلي) ---------- */
const ITA='#D35400',LIT2='#FBE5D0',LGRY='#e9ecee';
/* كاب الشلة فوق راس MAN(x,y,h) */
const CAP=(x,y,h)=>{const r=h*.15;return `M${F(x-r*1.05)},${F(y+r*.7)} a${F(r*1.05)},${F(r)} 0 0,1 ${F(r*2.1)},0 Z M${F(x+r*1.05)},${F(y+r*.7)} h${F(r)} `};
function GANG(o,x,y,h,col){P(o,MAN(x,y,h),col,3,.35);P(o+.1,CAP(x,y,h),col,2.5,.2,col)}
function GANGS(o,x,y,n,h,g,col){PT(n).forEach(i=>GANG(o+i*.07,x-i*g,y,h,col))}
function KIDS(o,x,y,n,h,g){PT(n).forEach(i=>KID(o+i*.05,x-i*g,y,h))}
/* الكابتن: طالب بشارة على دراعه */
function CAPT(o,x,y,h){KID(o,x,y,h);P(o+.25,BAND(+F(x-h*.14),+F(y+h*.43),h/160),YD,3,.2,Y)}
/* دايرة طلبة من فوق */
const DAYRA=(x,y,r)=>CI(x,y,r)+PT(4).map(i=>CI(+F(x+r*.45*Math.cos(i*1.57+.78)),+F(y+r*.45*Math.sin(i*1.57+.78)),+F(r*.17))).join('');
/* أيقونات أدوات الشلة الأربعة */
const PUSHI=(x,y,s=1)=>MAN(x,+F(y-60*s),+F(70*s))+ARW(+F(x-18*s),+F(y-26*s),+F(x-70*s),+F(y-26*s),+F(12*s));
const KIOSKI=(x,y,s=1)=>KIOSK(x,y,s*.7);
const RADIO=(x,y,s=1)=>SPK(+F(x-16*s),+F(y-18*s),1.4*s)+ARC(+F(x+10*s),+F(y-18*s),+F(34*s),-.7,.7)+ARC(+F(x+10*s),+F(y-18*s),+F(48*s),-.7,.7);
const DAYRAS=(x,y,s=1)=>DAYRA(+F(x-26*s),+F(y-46*s),+F(20*s))+DAYRA(+F(x+26*s),+F(y-46*s),+F(20*s))+DAYRA(+F(x-26*s),+F(y-4*s),+F(20*s))+DAYRA(+F(x+26*s),+F(y-4*s),+F(20*s));
const TOOLI=(k,x,y,s=1)=>[PUSHI,KIOSKI,RADIO,DAYRAS][k](x,y,s);
const TOOLC=[FRN,BRN,PUR,R];
/* بندقية قديمة: x الدبشك، y */
const GUN=(x,y,s=1)=>`M${x},${y} l${F(-16*s)},${F(-14*s)} h${F(-30*s)} l${F(-6*s)},${F(10*s)} l${F(10*s)},${F(16*s)} Z M${F(x-46*s)},${F(y-14*s)} h${F(-80*s)} v${F(-6*s)} h${F(80*s)} M${F(x-40*s)},${F(y-8*s)} l${F(-4*s)},${F(10*s)} `;
/* ترابيزة لجنة عليها ورق وقلم */
const TBLP=(x,y,w)=>TABLEX(x,y,w)+RC(x+20,y-62,40,16)+RC(x+w-70,y-64,44,18)+`M${F(x+w/2-20)},${y-50} l30,-14 `;
/* خيوط بين ناس (شبكة) — نقط ومربوطة */
const NETP=[[0,0],[70,-30],[140,0],[40,60],[110,60]];
const NETN=(x,y)=>NETP.map(([a,b])=>CI(x-a,y+b,12)).join('');
const NETL=(x,y)=>[[0,1],[1,2],[0,3],[3,4],[4,2],[1,3],[1,4]].map(([i,j])=>`M${x-NETP[i][0]},${y+NETP[i][1]} L${x-NETP[j][0]},${y+NETP[j][1]} `).join('');
const NETC=(x,y)=>[[0,1],[3,4],[1,4]].map(([i,j])=>{const mx=x-(NETP[i][0]+NETP[j][0])/2,my=y+(NETP[i][1]+NETP[j][1])/2;return `M${mx-7},${my-7} l14,14 M${mx+7},${my-7} l-14,14 `}).join('');
/* خرايط مبسّطة (شكل تقريبي): x,y الركن اليمين فوق */
const SHP=(pts,x,y,s)=>pts.map((p,i)=>(i?'L':'M')+F(x-p[0]*s)+','+F(y+p[1]*s)).join(' ')+' Z ';
const LIBP=[[0,0],[40,8],[70,30],[110,18],[150,26],[190,6],[230,18],[230,190],[200,190],[200,212],[120,170],[70,190],[10,150],[0,60]];
const LIBYA=(x,y,s=1)=>SHP(LIBP,x,y,s);
const BLOBM=(x,y,w,h)=>BLOB(x-w,y,w,h);
/* مرتبة الشخصيات (رسم تخيّلي) */
const KEFF=(x,y,h)=>{const r=h*.15;return `M${F(x-r*1.3)},${F(y+r*2.2)} L${F(x-r*1.15)},${F(y-r*.2)} Q${x},${F(y-r*1.1)} ${F(x+r*1.15)},${F(y-r*.2)} L${F(x+r*1.3)},${F(y+r*2.2)} M${F(x-r*1.2)},${F(y+r*.1)} h${F(r*2.4)} `};
const MUST2=(x,y,h)=>{const r=h*.15;return `M${F(x-r*.62)},${F(y+r*1.42)} q${F(r*.31)},${F(-r*.28)} ${F(r*.62)},0 q${F(r*.31)},${F(-r*.28)} ${F(r*.62)},0 `};
const TIE=(x,y,h)=>`M${x},${F(y+h*.31)} l${F(-h*.03)},${F(h*.06)} l${F(h*.03)},${F(h*.16)} l${F(h*.03)},${F(-h*.16)} Z M${F(x-h*.12)},${F(y+h*.3)} L${x},${F(y+h*.42)} L${F(x+h*.12)},${F(y+h*.3)} `;
/* kind: mukh عمر المختار، atr سلطان باشا الأطرش، main الشيخ ماء العينين، fasi علال الفاسي، bourg الحبيب بورقيبة، bella أحمد بن بلة، dey الداي حسين */
function HERO(o,x,y,h,kind,lab){const c=N;P(o,MAN(x,y,h),c,3,.45);
 if(kind=='mukh'){P(o+.12,TURBA(x,y,h,1.4),c,3,.25,'#fff');P(o+.2,GLAS(x,+F(y+h*.15),h/170),c,2,.2);P(o+.26,BEARDA(x,y,h,1.4),GRY,2.5,.25,'#f4f4f4')}
 else if(kind=='atr'){P(o+.12,KEFF(x,y,h),c,3,.25,'#fff');P(o+.22,MUST2(x,y,h),c,3,.2)}
 else if(kind=='main'){P(o+.12,TURBA(x,y,h,1.6),BLU,3,.25,SKY);P(o+.22,BEARDA(x,y,h,1.8),N,2.5,.25,'#6b5a4a')}
 else if(kind=='fasi'){P(o+.12,TARB(x,y+2,h/90),R,3,.25,'#E58A7F');P(o+.2,GAL(x,y,h),c,3,.25,'#f4efe6')}
 else if(kind=='bourg'){P(o+.12,TIE(x,y,h),c,2.5,.2,N);P(o+.2,GLAS(x,+F(y+h*.15),h/170),c,2,.2)}
 else if(kind=='bella'){P(o+.12,TIE(x,y,h),c,2.5,.2,N);P(o+.2,MUST2(x,y,h),c,3,.2)}
 if(lab!==false)W(o+.25,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* تاب بعنوان الكتاب (مكتوب بس، مش منطوق: استثناء السكريبت) */
function TABT(o,x,y,w,text,pg,sz){sz=sz||18;P(o,RC(x,y,w,40),BRN,3,.4,CREAM);W(o+.1,x+w-12,y+27,text,sz,N);LASTW.tab=1;if(pg){WC(o+.3,pg,GR,16);LASTW.tab=1}}
/* وقفة ٣ ثواني */
const RQ3=(y,qx,qy)=>{Q(atp(y||0),qx,qy,2.9);CDR2(atp(y||0),qx-80,qy-10,14,3)};
const RQN=(i,qx,qy,n)=>{Q(atp(i),qx,qy,n-.1);CDR2(atp(i),qx-80,qy-10,14,n)};
/* حبل مظفور من تلات خيوط */
const BRAID=(x1,y,x2,k)=>{const n=8,w=(x2-x1)/n;return PT(n).map(i=>`M${F(x1+i*w)},${y+(((i+k)%3)-1)*10} Q${F(x1+i*w+w/2)},${y+(((i+k+1)%3)-1)*14} ${F(x1+(i+1)*w)},${y+(((i+k+1)%3)-1)*10} `).join('')};
/* شعلة على قاعدة */
function TORCHF(o,x,y,s){P(o,`M${F(x-14*s)},${y} h${F(28*s)} l${F(-6*s)},${F(-30*s)} h${F(-16*s)} Z`,BRN,3,.2,PAP);P(o+.1,FLAME(x,+F(y-30*s),s*1.4),FLM,3,.3,Y)}
/* قيد مكسور */
const CUFFB=(x,y,s=1)=>EL(+F(x-30*s),y,+F(20*s),+F(14*s))+EL(+F(x+30*s),y,+F(20*s),+F(14*s))+`M${F(x-10*s)},${y} l${F(6*s)},${F(-4*s)} M${F(x+10*s)},${y} l${F(-6*s)},${F(4*s)} `;
/* إيدين ماسكين في بعض */
const CLASP=(x,y,s=1)=>`M${F(x-60*s)},${F(y+10*s)} h${F(40*s)} q${F(14*s)},${F(-14*s)} ${F(28*s)},0 M${F(x+60*s)},${F(y-10*s)} h${F(-40*s)} q${F(-14*s)},${F(14*s)} ${F(-28*s)},0 `+EL(x,y,+F(18*s),+F(12*s));
/* تاب صفحة بس */
const PGT9=(o,x,y,pg)=>{P(o,RC(x,y,96,40),BRN,3,.4,CREAM);W(o+.15,x+48,y+28,pg,19,GR,'middle');LASTW.tab=1};

/* ---------- من L9A_p0: إضافات L8B (الموبايل) + موتيفات الدرس ٩ (نسخة L9A: SGATE, CANT, HORN, CIRC4, AWM …) — GANG بتاعتها اتسمّت GANGA، ولون إيطاليا الأخضر ITAG ---------- */
/* ---------- إضافات L8B: الموبايل، والتطبيقات المضروبة، وطبقات الحماية ---------- */
const PHC='#33414d',LGR='#eceff1',SCRF='#f7fbff';
/* موبايل: x,y الركن الشمال-العلوي */
const PHN=(x,y,w,h)=>RR(x,y,w,h,+F(w*.12))+`M${F(x+w*.38)},${y+16} h${F(w*.24)} `+CI(+F(x+w/2),y+h-18,8);
/* شاشة الموبايل (المستطيل الداخلي) */
const PHS=(x,y,w,h)=>RC(x+14,y+34,w-28,h-70);
/* أيقونة تطبيق: مربع مدوّر حوالين (x,y) */
const APPI=(x,y,s)=>RR(+F(x-s/2),+F(y-s/2),s,s,+F(s*.24));
/* فقاعة صابون */
const SOAP=(x,y,r)=>CI(x,y,r)+ARC(x,y,+F(r*.72),3.6,4.4);
/* بطارية نايمة: x,y الركن الشمال-العلوي */
const BATT=(x,y,w,h)=>RR(x,y,w,h,+F(h*.16))+RC(x+w,+F(y+h*.3),+F(h*.16),+F(h*.4));
const BFILL=(x,y,w,h,k)=>RC(x+5,y+5,+F((w-10)*k),h-10);
/* شرارة */
const SPARK=(x,y,s=1)=>RAYS(x,y,+F(5*s),+F(20*s),8)+`M${F(x-6*s)},${F(y-4*s)} l${F(8*s)},${F(-8*s)} l${F(-2*s)},${F(10*s)} l${F(8*s)},${F(-6*s)} `;
/* بيت أكبر بشباك: x المنتصف، y القاعدة */
const BHOUSE=(x,y,s=1)=>`M${F(x-40*s)},${y} V${F(y-50*s)} L${x},${F(y-86*s)} L${F(x+40*s)},${F(y-50*s)} V${y} Z `+RC(+F(x-14*s),+F(y-40*s),+F(28*s),+F(24*s));
/* دواير بتتسع */
const RIPL=(x,y,r)=>CI(x,y,+F(r*.3))+ARC(x,y,+F(r*.65),-2.4,-.7)+ARC(x,y,+F(r*.65),.7,2.4)+ARC(x,y,r,-2.5,-.6)+ARC(x,y,r,.6,2.5);
/* طريق لقدّام */
const ROADF=(x,y,s=1)=>`M${F(x-34*s)},${y} L${F(x-8*s)},${F(y-70*s)} M${F(x+34*s)},${y} L${F(x+8*s)},${F(y-70*s)} `+PT(3).map(i=>`M${x},${F(y-6*s-i*22*s)} v${F(-12*s+i*3*s)} `).join('');
/* سحابة رمادي صغيرة */
const GCL=(x,y,s=1)=>CLOUD(x,y,s);
/* راس + دماغ من الجنب */
const HEADP=(x,y,s=1)=>`M${F(x+30*s)},${F(y+40*s)} v${F(-14*s)} q${F(-40*s)},${F(-4*s)} ${F(-38*s)},${F(-44*s)} q${F(4*s)},${F(-38*s)} ${F(42*s)},${F(-38*s)} q${F(40*s)},0 ${F(40*s)},${F(36*s)} l${F(10*s)},${F(18*s)} h${F(-10*s)} v${F(16*s)} h${F(-14*s)} v${F(12*s)} `;
/* كشاف نور نازل */
const SPOT=(x,y,w,h)=>`M${F(x-8)},${y} L${F(x-w/2)},${y+h} H${F(x+w/2)} L${F(x+8)},${y} Z `;
/* بروفايل: كارت فيه صورة وسطور */
const PROF=(x,y,w,h)=>RR(x,y,w,h,10)+CI(x+w-30,y+30,18)+`M${x+14},${y+24} h${w-70} M${x+14},${y+42} h${F((w-70)*.6)} `;
/* زرار «إعادة توجيه»: مستطيل وسهم ملفوف */
const FWD=(x,y,w,h)=>RR(x,y,w,h,+F(h*.4));
const FWA=(x,y,s=1)=>`M${F(x+16*s)},${F(y+10*s)} q0,${F(-18*s)} ${F(-22*s)},${F(-18*s)} h${F(-10*s)} M${F(x-24*s)},${F(y-8*s)} l${F(10*s)},${F(-8*s)} M${F(x-24*s)},${F(y-8*s)} l${F(10*s)},${F(8*s)} `;
/* تورتة: x المنتصف، y القاعدة؛ ترجع مسارات الطبقات من تحت لفوق */
const CAKE=(x,y,w,lh,n)=>PT(n).map(i=>RR(+F(x-w/2+i*6),+F(y-(i+1)*lh),+F(w-i*12),lh,6));
/* سهم دايري (التحديثات) */
const REFR=(x,y,r)=>{const a0=-1.1,a1=4.5,p=a=>[+F(x+r*Math.cos(a)),+F(y+r*Math.sin(a))],[ex,ey]=p(a1),tx=-Math.sin(a1),ty=Math.cos(a1),h=r*.55,hd=k=>`M${ex},${ey} L${F(ex-h*(tx*Math.cos(k)-ty*Math.sin(k)))},${F(ey-h*(tx*Math.sin(k)+ty*Math.cos(k)))} `;return `M${p(a0)} A${r},${r} 0 1,1 ${ex},${ey} `+hd(.55)+hd(-.55)};
/* ميزان صغير */
const MBAL=(x,y,s=1)=>`M${x},${F(y-16*s)} V${F(y+16*s)} M${F(x-12*s)},${F(y+16*s)} h${F(24*s)} M${F(x-22*s)},${F(y-12*s)} H${F(x+22*s)} M${F(x-22*s)},${F(y-12*s)} l${F(-7*s)},${F(14*s)} h${F(14*s)} Z M${F(x+22*s)},${F(y-12*s)} l${F(-7*s)},${F(14*s)} h${F(14*s)} Z `;
/* حقنة */
const SYR=(x,y,s=1)=>RC(x,+F(y-9*s),+F(60*s),+F(18*s))+`M${F(x+60*s)},${y} h${F(20*s)} M${F(x+80*s)},${F(y-10*s)} v${F(20*s)} M${x},${y} h${F(-30*s)} M${x},${F(y-9*s)} l${F(-6*s)},${F(9*s)} l${F(6*s)},${F(9*s)} M${F(x+20*s)},${F(y-9*s)} v${F(8*s)} M${F(x+34*s)},${F(y-9*s)} v${F(8*s)} `;
/* جسر بقوس: x الطرف الشمال، y سطح الجسر */
const BRG=(x,y,w)=>`M${x},${y} h${w} M${x},${y+10} h${w} M${x+10},${y+60} Q${F(x+w/2)},${y-10} ${x+w-10},${y+60} M${F(x+w*.3)},${y+10} v${F(16)} M${F(x+w*.5)},${y+10} v12 M${F(x+w*.7)},${y+10} v${F(16)} `;
/* شرخ في الجسر */
const BCRK=(x,y)=>`M${x},${y-4} l-8,14 l12,8 l-8,16 l6,12 `;
/* كيبورد بزراير */
const KBD=(x,y,c,r,k)=>PT(r).map(j=>PT(c).map(i=>RR(x+i*(k+8),y+j*(k+8),k,k,6)).join('')).join('');
/* مقص */
/* قناع بسيط */
const MASKS=(x,y,s=1)=>`M${F(x-34*s)},${F(y-12*s)} q${F(34*s)},${F(-24*s)} ${F(68*s)},0 q${F(2*s)},${F(30*s)} ${F(-16*s)},${F(36*s)} q${F(-18*s)},${F(6*s)} ${F(-18*s)},${F(-6*s)} q0,${F(12*s)} ${F(-18*s)},${F(6*s)} q${F(-18*s)},${F(-6*s)} ${F(-16*s)},${F(-36*s)} Z `+EL(+F(x-16*s),+F(y),+F(8*s),+F(5*s))+EL(+F(x+16*s),+F(y),+F(8*s),+F(5*s));
/* شخص حاضن نفسه */
const HUGM=(x,y,h)=>{const r=h*.15;return CI(x,+F(y+r),+F(r))+`M${x},${F(y+2*r)} V${F(y+h*.66)} M${F(x-h*.18)},${F(y+h*.36)} q${F(h*.2)},${F(h*.16)} ${F(h*.36)},0 M${F(x-h*.16)},${F(y+h*.44)} q${F(h*.18)},${F(h*.14)} ${F(h*.32)},0 M${x},${F(y+h*.66)} l${F(-h*.14)},${F(h*.34)} M${x},${F(y+h*.66)} l${F(h*.14)},${F(h*.34)} `};
/* عربية تسوّق */
const CART=(x,y,s=1)=>`M${F(x+50*s)},${F(y-60*s)} h${F(-12*s)} l${F(-10*s)},${F(40*s)} h${F(-60*s)} l${F(-8*s)},${F(-30*s)} h${F(78*s)} `+CI(+F(x-22*s),+F(y-10*s),+F(6*s))+CI(+F(x+18*s),+F(y-10*s),+F(6*s));
/* مئذنة وبرج كنيسة (سيلويت) */
const MINR=(x,y,s=1)=>`M${F(x-12*s)},${y} V${F(y-110*s)} h${F(24*s)} V${y} M${F(x-18*s)},${F(y-110*s)} h${F(36*s)} M${F(x-10*s)},${F(y-110*s)} V${F(y-140*s)} h${F(20*s)} V${F(y-110*s)} M${F(x-10*s)},${F(y-140*s)} Q${x},${F(y-170*s)} ${F(x+10*s)},${F(y-140*s)} M${x},${F(y-160*s)} v${F(-14*s)} `;
const CHTW=(x,y,s=1)=>`M${F(x-22*s)},${y} V${F(y-80*s)} L${x},${F(y-110*s)} L${F(x+22*s)},${F(y-80*s)} V${y} M${x},${F(y-110*s)} v${F(-26*s)} M${F(x-9*s)},${F(y-126*s)} h${F(18*s)} `;
/* ساعي بريد: شنطة على جنبه */
const MBAGP=(x,y,h)=>RC(+F(x+h*.04),+F(y+h*.44),+F(h*.26),+F(h*.2))+`M${F(x-h*.12)},${F(y+h*.3)} L${F(x+h*.17)},${F(y+h*.44)} `;
/* لوح رسم بخريطة */
const DRAFT=(x,y,w,h)=>RC(x,y,w,h)+`M${x+10},${y+h-12} L${F(x+w*.4)},${y+16} L${F(x+w*.7)},${F(y+h*.6)} L${x+w-10},${y+12} `+CI(+F(x+w*.4),y+16,4)+CI(+F(x+w*.7),+F(y+h*.6),4);
/* هاكر بكابيشون: راجل غامق، كابيشون، ولابتوب */
function HACK(o,x,y,h){const r=h*.15;P(o,MAN(x,y,h),PHC,4,.4);P(o+.12,`M${F(x-r*1.5)},${F(y+r*2.2)} Q${F(x-r*1.6)},${F(y-r*.9)} ${x},${F(y-r*.8)} Q${F(x+r*1.6)},${F(y-r*.9)} ${F(x+r*1.5)},${F(y+r*2.2)}`,PHC,4,.3);P(o+.2,LAPT(+F(x+h*.42),+F(y+h*.7),h/120),PHC,3,.3,'#dfe6ea')}
/* أيقونات السبع تطبيقات: k رقم الأداة (0..6)، (x,y) المنتصف، s مقاس */
const IC7=(k,x,y,s=1)=>[
 ()=>MIC(x,+F(y+4*s),.42*s)+WV(+F(x-22*s),+F(y-16*s),3,+F(14*s)),
 ()=>SOAP(x,y,+F(18*s))+CI(+F(x+4*s),+F(y+2*s),+F(4*s)),
 ()=>BATT(+F(x-20*s),+F(y-8*s),+F(34*s),+F(16*s))+SPARK(+F(x+2*s),+F(y-16*s),.35*s),
 ()=>CROWN(x,+F(y+12*s),.28*s),
 ()=>TORN(+F(x-18*s),+F(y-14*s),+F(36*s),+F(30*s)),
 ()=>RC(+F(x-18*s),+F(y+2*s),+F(36*s),+F(10*s))+RC(+F(x-14*s),+F(y-8*s),+F(28*s),+F(10*s))+RC(+F(x-10*s),+F(y-18*s),+F(20*s),+F(10*s)),
 ()=>BATT(+F(x-16*s),+F(y-6*s),+F(28*s),+F(14*s))+`M${F(x-2*s)},${F(y+12*s)} v${F(10*s)} l${F(-5*s)},${F(-5*s)} M${F(x-2*s)},${F(y+22*s)} l${F(5*s)},${F(-5*s)} `][k]();
const IC7C=[PHC,BLU,FLM,YD,BRN,PUR,GRY];
/* شبكة أماكن التطبيقات جوّه موبايل عرضه w عند (x,y) */
const SLOTS=(x,y,w,h)=>PT(7).map(i=>[+F(x+w*(.78-(i%3)*.28)),+F(y+h*(.22+Math.floor(i/3)*.22))]);
/* تاب فيه رقم من الكتاب + كلام منطوق */
function TABN(x,y,w,num,text,pg,sz,o={}){sz=sz||19;const ts=FIND(text,o.n);P(ts[0]-.05,RC(x,y,w,40),BRN,3,.4,CREAM);W(ts[0],x+w-12,y+28,num,sz,N);SAYW(x+w-24-sz*1.4,y+28,sz,N,text,Object.assign({w:w-40-sz*1.4-(pg?60:0)},o));if(pg)WC(ts[ts.length-1]+.2,pg,GR,16)}

/* ---------- موتيفات الدرس ٩: ملعب المدرسة (الملعب = البلد، الفصل = الشعب، الشلة الغريبة = الاستعمار) ---------- */
const ITAG='#2E7D4F',LITA='#DDF1E4',GNG=FRN;
/* شخص بكاب (لبس الشلة الغريبة): x المنتصف، y أعلى الراس */
const CAPH=(x,y,h)=>{const r=h*.15;return `M${F(x-r*1.15)},${F(y+r*.55)} Q${x},${F(y-r*1.1)} ${F(x+r*1.15)},${F(y+r*.55)} Z M${F(x+r*1.1)},${F(y+r*.5)} h${F(r*1.1)} `};
function GANGA(o,xs,y,h,col,dt){xs.forEach((x,i)=>{const t=o+i*(dt==null?.07:dt);P(t,MAN(x,y,h),col||GNG,3,.3);P(t+.05,CAPH(x,y,h),col||GNG,2.5,.2,col||GNG)})}
/* الفصل (أصحاب الملعب): ناس بلبس المدرسة (قميص أبيض) */
function CLS(o,xs,y,h,dt,col){xs.forEach((x,i)=>{const t=o+i*(dt==null?.06:dt);P(t,MAN(x,y,h),col||N,3,.3)})}
/* بوابة المدرسة: x المنتصف، y الأرض، w العرض */
const SGATE=(x,y,w,h=70)=>`M${F(x-w/2)},${y} V${y-h} M${F(x+w/2)},${y} V${y-h} M${F(x-w/2-8)},${y-h} h${w+16} M${F(x-w/2)},${y-h+14} h${w} `+PT(5).map(i=>`M${F(x-w/2+(i+1)*w/6)},${y-h+14} V${y-6} `).join('');
/* كتف بيزق: x,y مركز الراس */
const PUSH=(x,y,s=1)=>CI(x,y,+F(9*s))+`M${F(x+3*s)},${F(y+9*s)} L${F(x+16*s)},${F(y+40*s)} M${F(x+6*s)},${F(y+18*s)} L${F(x-18*s)},${F(y+16*s)} M${F(x+16*s)},${F(y+40*s)} l${F(-12*s)},${F(22*s)} M${F(x+16*s)},${F(y+40*s)} l${F(10*s)},${F(22*s)} M${F(x-24*s)},${F(y+6*s)} v${F(22*s)} M${F(x+30*s)},${F(y+8*s)} h${F(14*s)} M${F(x+32*s)},${F(y+20*s)} h${F(16*s)} M${F(x+30*s)},${F(y+32*s)} h${F(12*s)} `;
/* شباك الكانتين: x المنتصف، y القاعدة */
const CANT=(x,y,s=1)=>RC(+F(x-30*s),+F(y-36*s),+F(60*s),+F(36*s))+`M${F(x-36*s)},${F(y-36*s)} l${F(8*s)},${F(-14*s)} h${F(56*s)} l${F(8*s)},${F(14*s)} Z `+RC(+F(x-18*s),+F(y-28*s),+F(36*s),+F(18*s))+`M${F(x-34*s)},${F(y-10*s)} h${F(68*s)} `;
/* سماعة إذاعة (بوق) على عمود: x العمود، y الأرض */
const HORN=(x,y,s=1)=>`M${x},${y} V${F(y-60*s)} M${x},${F(y-60*s)} l${F(-10*s)},${F(-6*s)} L${F(x-34*s)},${F(y-24*s)} L${F(x-38*s)},${F(y-48*s)} Z `;
const HWAV=(x,y,s=1)=>ARC(+F(x-42*s),+F(y-38*s),+F(12*s),2.4,3.9)+ARC(+F(x-42*s),+F(y-38*s),+F(22*s),2.4,3.9);
/* فصل متقسم لأربع دواير (كل دايرة فيها تلات نقط): x,y المركز */
const C4P=(x,y,s=1)=>[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>[+F(x+a*26*s),+F(y+b*20*s)]);
const CIRC4=(x,y,s=1)=>C4P(x,y,s).map(([cx,cy])=>CI(cx,cy,+F(17*s))+PT(3).map(i=>CI(+F(cx-7*s+i*7*s),cy,+F(2.5*s))).join('')).join('');
/* ترسين متشبكين */
const GEARS=(x,y,r)=>GEAR(x,y,r)+GEAR(+F(x-r*2.1),+F(y+r*.6),+F(r*.75));
/* علمين بيتسابقوا */
const RACE=(x,y,s=1)=>FLAG(x,y,.6*s)+FLAG(+F(x-50*s),+F(y+8*s),.6*s)+`M${F(x+12*s)},${F(y-30*s)} h${F(20*s)} M${F(x+12*s)},${F(y-20*s)} h${F(14*s)} `;
/* مركب على طريق بحر */
const SEAR=(x,y,s=1)=>SAIL(x,y,.8*s)+`M${F(x-70*s)},${F(y+20*s)} q${F(17*s)},${F(-8*s)} ${F(35*s)},0 t${F(35*s)},0 t${F(35*s)},0 t${F(35*s)},0 `;
/* شوال وحجر خام */
const ORE=(x,y,s=1)=>`M${F(x-20*s)},${y} l${F(6*s)},${F(-18*s)} l${F(16*s)},${F(-6*s)} l${F(16*s)},${F(8*s)} l${F(4*s)},${F(16*s)} Z `;
/* علم فرنسا (تلات شرايط طولي): x العصاية، y الأرض */
function FRFLAG(o,x,y,s){s=s||1;P(o,`M${x},${y} V${F(y-70*s)}`,N,3,.2);P(o+.05,RC(+F(x-54*s),+F(y-70*s),+F(18*s),+F(34*s)),FRN,2,.2,R);P(o+.1,RC(+F(x-36*s),+F(y-70*s),+F(18*s),+F(34*s)),GR,2,.2,'#fff');P(o+.15,RC(+F(x-18*s),+F(y-70*s),+F(18*s),+F(34*s)),FRN,2,.2,FRN)}
/* علم إيطاليا (أخضر/أبيض/أحمر) */
function ITFLAG(o,x,y,s){s=s||1;P(o,`M${x},${y} V${F(y-70*s)}`,N,3,.2);P(o+.05,RC(+F(x-54*s),+F(y-70*s),+F(18*s),+F(34*s)),ITAG,2,.2,R);P(o+.1,RC(+F(x-36*s),+F(y-70*s),+F(18*s),+F(34*s)),GR,2,.2,'#fff');P(o+.15,RC(+F(x-18*s),+F(y-70*s),+F(18*s),+F(34*s)),ITAG,2,.2,ITAG)}
/* موجات طالعة من نقطة */
const WAVES=(x,y,s=1)=>ARC(x,y,+F(14*s),-1,1)+ARC(x,y,+F(26*s),-1,1)+ARC(x,y,+F(38*s),-1,1);
/* خريطة الوطن العربي (سكيتش من غير أسامي): وحدة 400×180، x,y الركن الشمال-العلوي */
const AWU=[[0,62],[26,34],[70,22],[120,26],[160,16],[178,30],[196,56],[240,62],[288,58],[318,44],[330,22],[352,8],[384,14],[396,44],[372,64],[340,70],[332,112],[312,140],[264,152],[200,150],[130,160],[54,174],[14,156],[0,112]];
const AWM=(x,y,s)=>mp(AWU,x,y,s)+'Z';
const AWP={مغ:[44,70],مو:[34,136],جز:[110,84],تو:[166,40],لي:[226,96],مص:[292,96],سو:[358,36]};
const AWX=(k,x,y,s)=>[+F(x+AWP[k][0]*s),+F(y+AWP[k][1]*s)];
/* مروحة إيد: x,y مسكة الإيد */
const FAN=(x,y,s=1)=>`M${x},${y} v${F(-22*s)} `+`M${F(x-30*s)},${F(y-40*s)} A${F(36*s)},${F(36*s)} 0 0,1 ${F(x+30*s)},${F(y-40*s)} L${x},${F(y-22*s)} Z `+[-18,-6,6,18].map(d=>`M${x},${F(y-22*s)} L${F(x+d*1.3*s)},${F(y-56*s)} `).join('');
/* عنقود عنب */
const GRAPE=(x,y,s=1)=>[[0,0],[-9,-2],[9,-2],[-5,8],[5,8],[0,16],[-13,-11],[0,-11],[13,-11]].map(([a,b])=>CI(+F(x+a*s),+F(y+b*s),+F(6*s))).join('')+`M${x},${F(y-17*s)} q${F(4*s)},${F(-10*s)} ${F(12*s)},${F(-12*s)} `;
/* بير بيفضى */
const WELL=(x,y,s=1)=>`M${F(x-30*s)},${y} V${F(y-30*s)} M${F(x+30*s)},${y} V${F(y-30*s)} M${F(x-30*s)},${y} h${F(60*s)} `+EL(x,+F(y-30*s),+F(30*s),+F(8*s))+`M${F(x-24*s)},${F(y-30*s)} V${F(y-74*s)} H${F(x+24*s)} V${F(y-30*s)} M${x},${F(y-74*s)} v${F(30*s)} `;
/* سلّم بيطول: x المنتصف، y تحت، h الطول */
const TLAD=(x,y,h,s=1)=>`M${F(x-14*s)},${y} V${y-h} M${F(x+14*s)},${y} V${y-h} `+PT(Math.max(3,Math.round(h/24))).map(i=>`M${F(x-14*s)},${F(y-12-i*24)} h${F(28*s)} `).join('');
/* التلات عمدان بتوع الهوية (الدرس ٨): x الأيمن، y القاعدة */
const PIL3=(x,y,h,g=46)=>PT(3).map(i=>{const cx=x-i*g;return `M${cx-12},${y} V${y-h} M${cx+12},${y} V${y-h} M${cx-18},${y-h} h36 M${cx-18},${y} h36 `}).join('');
const PIL3K=(x,y,h,g=46)=>PT(3).map(i=>CRK(x-i*g,y-h+6,y-8)).join('');
/* مدرسة صغيرة بعلم (فرنسا) فوقها: x المنتصف، y الأرض */
function FSCH(o,x,y,s,flag){P(o,SCH(x,y,s),N,3,.3,'#fff');if(flag)FRFLAG(o+.15,+F(x+6*s),+F(y-50*s),.5*s)}
/* حروف غريبة (شخبطة) وحروف بتتمسح */
const LAT=(x,y,n,s=1)=>PT(n).map(i=>`M${F(x-i*16*s)},${y} l${F(-5*s)},${F(-16*s)} l${F(-5*s)},${F(16*s)} M${F(x-i*16*s-8*s)},${F(y-6*s)} h${F(-4*s)} `).join('');
/* خوذة (عسكرية) */
const HLM=(x,y,s=1)=>HELM(x,y,s);
/* برج حراسة */
const WTOW=(x,y,s=1)=>`M${F(x-20*s)},${y} L${F(x-12*s)},${F(y-70*s)} M${F(x+20*s)},${y} L${F(x+12*s)},${F(y-70*s)} M${F(x-17*s)},${F(y-30*s)} h${F(34*s)} `+RC(+F(x-22*s),+F(y-96*s),+F(44*s),+F(26*s))+`M${F(x-28*s)},${F(y-96*s)} L${x},${F(y-114*s)} L${F(x+28*s)},${F(y-96*s)} Z `;
/* صف عساكر بخوذ: xs */
function SOLRow(o,xs,y,h){P(o,xs.map(x=>MAN(x,y,h)).join(''),KHK,3,.4);P(o+.12,xs.map(x=>HELM(x,+F(y+h*.08),h/110)).join(''),KHK,2.5,.25,'#D8CFA0')}
/* إيد كبيرة ماسكة إيد صغيرة (الانتداب): x,y نقطة المسكة */
const HOLDH=(x,y,s=1)=>`M${F(x+90*s)},${F(y-30*s)} Q${F(x+40*s)},${F(y-24*s)} ${F(x+12*s)},${y} M${F(x-60*s)},${F(y+20*s)} Q${F(x-30*s)},${F(y+14*s)} ${F(x-8*s)},${F(y+2*s)} `+EL(x,y,+F(16*s),+F(12*s));
/* شاحن */
const CHRG=(x,y,s=1)=>RR(+F(x-12*s),+F(y-18*s),+F(24*s),+F(26*s),+F(4*s))+`M${F(x-5*s)},${F(y-18*s)} v${F(-10*s)} M${F(x+5*s)},${F(y-18*s)} v${F(-10*s)} M${x},${F(y+8*s)} q0,${F(26*s)} ${F(-30*s)},${F(26*s)} `;
/* إيد بتاخد (جاية من الشمال) */
const TAKEH=(x,y,s=1)=>`M${F(x-80*s)},${F(y-8*s)} H${F(x-16*s)} M${F(x-80*s)},${F(y+12*s)} H${F(x-16*s)} `+RR(+F(x-18*s),+F(y-14*s),+F(30*s),+F(30*s),+F(10*s));
/* كيس فلوس */
const MBG=(x,y,s=1)=>MBAG(x,y,s)+`M${F(x-6*s)},${F(y-20*s)} h${F(12*s)} M${x},${F(y-28*s)} v${F(18*s)} `;
/* ناس على السلّم: فوق قليل وتحت زحمة */
const TOPF=(x,y,h)=>MAN(x,y-h,h*.3);
/* مصنع بمدخنة */
const FACTO=(x,y,s=1)=>FACT(x,y,s);
/* ميزان كفتين صغير بنصين مكتوبين برّه */
const LAYR=(x,y,w,h,k)=>RR(x-k*10,y-k*10,w+k*20,h+k*20,+F(w*.14));
/* موبايل الدرس ٨ بطبقات الحماية التلاتة (صغير): x,y الركن، w,h */
function MOB3(o,x,y,w,h,dt){dt=dt==null?.1:dt;P(o,PHN(x,y,w,h),PHC,3,.3,'#fff');[BLU,G,PUR].forEach((c,i)=>P(o+dt*(i+1),LAYR(x,y,w,h,i+1),c,2.5,.25))}
/* درع الدرس ٨ */
const SHD8=(o,x,y,s)=>P(o,SHLD(x,y,s),G,4,.3,LGN);
/* كارت «الفصل الجاي» */
const NEXTC=(o,x,y,w,h)=>P(o,RR(x,y,w,h,16),G,4,.4,LGN);

/* ---------- إضافات الدرس ١٠: الشلة الإنجليزي (لبس كحلي = بريطانيا) والشلة الإسباني (لبس أصفر = إسبانيا)، والألفة اللي بيتوشوش من ورا، وخريطة الوطن العربي ---------- */
const BRI='#1F3A68',LBR='#DDE4F1',ESP='#C99A06',LES='#FFF0B3';
/* خريطة الوطن العربي سكيتش (طول/عرض حقيقيين تقريبًا) — الإسقاط: x=(lon+18)*6*s ، y=(38-lat)*8*s ؛ الوحدة حوالي ٤٧٠×٢٣٥ */
const AWG=[[-5.9,35.9],[-1.8,35.1],[3,36.8],[8.6,36.9],[10.2,37.2],[11,35.5],[10.2,34],[11.5,33.1],[15,32.3],[20,31],[25,31.6],[29,30.9],[32.3,31.3],[34.2,31.3],[35,33],[35.9,35.8],[36.5,36.8],[42,37.1],[45,36.5],[46,35],[48,30.4],[48.4,28.5],[50.2,26.3],[51.5,25.4],[51.6,24.2],[54,24.1],[56.3,26.2],[56.4,24.8],[59.8,22.5],[57.8,19],[55,17],[52.2,15.7],[45,12.8],[43.4,12.6],[42.7,15.5],[39,21.5],[36.5,26],[35,28],[35,29.5],[34.6,29.5],[32.6,29.9],[33.6,27.5],[35.8,23.9],[37.2,21],[38.6,18],[36.5,14.3],[34,10],[24,9],[22,13],[24,19.5],[15,23],[11.9,23.5],[5.8,19.4],[4,19.1],[-4.8,25],[-6,24.9],[-5,16.5],[-11.4,15.5],[-16.5,16.1],[-17,21],[-13,27.7],[-11.5,28.3],[-9.8,29.5],[-9.8,31.5],[-6.8,34]];
const CTR={
 مصر:[[25,31.6],[29,30.9],[32.3,31.3],[34.2,31.3],[34.6,29.5],[32.6,29.9],[33.6,27.5],[35.8,23.9],[37,22],[25,22]],
 سودان:[[25,22],[37,22],[38.6,18],[36.5,14.3],[34,10],[24,9],[22,13],[24,19.5]],
 عراق:[[42,37.1],[45,36.5],[46,35],[48,30.4],[47.5,29.5],[44.7,29.2],[39,32.2],[41.2,34.4]],
 فلسطين:[[34.2,31.3],[35,33],[35.6,32.7],[35.5,31.5],[34.9,29.6]],
 مغرب:[[-5.9,35.9],[-1.8,35.1],[-1.7,32.5],[-3.7,30.5],[-8.7,28.5],[-11.5,28.3],[-9.8,29.5],[-9.8,31.5],[-6.8,34]],
 شمغ:[[-5.9,35.9],[-1.8,35.1],[-2.3,34.5],[-6.6,34.5]],
 جزائر:[[-1.8,35.1],[3,36.8],[8.6,36.9],[8.3,34],[9.5,30.2],[9.8,26],[11.9,23.5],[5.8,19.4],[4,19.1],[-4.8,25],[-8.7,27.4],[-8.7,28.5],[-3.7,30.5],[-1.7,32.5]],
 ليبيا:[[11.5,33.1],[15,32.3],[20,31],[25,31.6],[25,22],[24,19.5],[15,23],[11.9,23.5],[9.8,26],[9.5,30.2],[10.2,30.8]]};
const GPT={مصر:[29.5,26.5],قناة:[32.4,30.4],سودان:[30,16],عدن:[45,12.9],خليج:[51,27.6],عراق:[44,33],فلسطين:[35.1,31.6],مغرب:[-6.5,31.5],سبتة:[-5.3,35.9],مليلية:[-2.9,35.3],جزائر:[2.5,29],ليبيا:[17,27],تونس:[9.5,34],هند:[62,20]};
const GXY=(lon,lat,x,y,s)=>[+F(x+(lon+18)*6*s),+F(y+(38-lat)*8*s)];
const GPATH=(pts,x,y,s)=>pts.map((p,i)=>(i?'L':'M')+GXY(p[0],p[1],x,y,s).join(',')).join(' ')+' Z ';
const AMAP=(x,y,s)=>GPATH(AWG,x,y,s);
const GP=(k,x,y,s)=>GXY(GPT[k][0],GPT[k][1],x,y,s);
const CTRY=(k,x,y,s)=>GPATH(CTR[k],x,y,s);
/* خريطة دولة لوحدها مكبّرة: (x,y) = الركن الشمال-العلوي للدولة نفسها */
const CBOX=k=>{const p=CTR[k];return [Math.min(...p.map(q=>q[0])),Math.max(...p.map(q=>q[1]))]};
const CTRYB=(k,x,y,s)=>{const [l0,t0]=CBOX(k);return GPATH(CTR[k],+F(x-(l0+18)*6*s),+F(y-(38-t0)*8*s),s)};
const CPB=(k,lon,lat,x,y,s)=>{const [l0,t0]=CBOX(k);return GXY(lon,lat,+F(x-(l0+18)*6*s),+F(y-(38-t0)*8*s),s)};
/* الألفة (من الفصل: نفس طالب L9B) بوشاح أحمر = نظام الحكم */
function ALFA(o,x,y,h){KID(o,x,y,h);P(o+.2,`M${F(x-h*.16)},${F(y+h*.32)} L${F(x+h*.16)},${F(y+h*.62)}`,R,5,.2)}
/* واحد من الشلة الكحلي واقف ورا الألفة وبيوشوشه (إيده جنب ودنه + موجات وشوشة) */
function WHSP(o,x,y,h){const bx=+F(x-h*.62);GANG(o,bx,+F(y-h*.06),h,BRI);P(o+.15,`M${F(bx+h*.06)},${F(y+h*.3)} Q${F(bx+h*.24)},${F(y+h*.16)} ${F(x-h*.2)},${F(y+h*.13)}`,BRI,3,.2);
 P(o+.25,ARC(+F(x-h*.17),+F(y+h*.13),+F(h*.07),2.3,4)+ARC(+F(x-h*.17),+F(y+h*.13),+F(h*.13),2.3,4),BRI,2,.2)}
const ALW=(o,x,y,h)=>{ALFA(o,x,y,h);WHSP(o+.2,x,y,h)};
/* حارس كحلي على بوابة: x المنتصف، y الأرض */
function GATEG(o,x,y,s){s=s||1;P(o,SGATE(x,y,+F(60*s),+F(70*s)),BRN,3,.3);GANG(o+.15,+F(x+44*s),+F(y-64*s),+F(64*s),BRI)}
/* أدوات الشلة الإنجليزي الخمسة: ٠ حراسة البوابات، ١ الألفة والوشوشة، ٢ الكانتين، ٣ الإذاعة، ٤ تفريق الفصل */
const T5C=[BRI,R,BRN,PUR,N],T5L=['عسكرية','سياسية','اقتصادية','ثقافية','اجتماعية'];
function T5(o,k,x,y,s){s=s||1;if(k==0)GATEG(o,x,y,.8*s);else if(k==1)ALW(o,+F(x+12*s),+F(y-74*s),+F(70*s));else if(k==2)P(o,TOOLI(1,x,y,s),BRN,3,.35,PAP);else if(k==3)P(o,TOOLI(2,x,+F(y-6*s),s),PUR,3,.35,LPU);else P(o,TOOLI(3,x,+F(y-14*s),.9*s),N,3,.35,'#fff')}
/* مركب حربي صغير */
const WSHIP=(x,y,s=1)=>SHIP(x,y,s)+`M${F(x+20*s)},${F(y-38*s)} l${F(26*s)},${F(-6*s)} `;
/* علم مرفوع (الاستقلال) */
const UPF=(x,y,s=1)=>`M${x},${y} V${F(y-70*s)} `+RC(+F(x-44*s),+F(y-70*s),+F(44*s),+F(28*s));
/* سلسلة (تبعية) بين نقطتين أفقيًا */
const CHN=(x1,x2,y,r=9)=>{const n=Math.max(2,Math.floor(Math.abs(x2-x1)/(r*1.6)));return PT(n).map(i=>i%2?`M${F(x1+(x2-x1)*i/n-r*.5)},${y} h${F(r)} `:EL(+F(x1+(x2-x1)*(i+.5)/n),y,+F(r*1.05),+F(r*.65))).join('')};
/* حتة بازل */
const PUZ=(x,y,s=1)=>`M${x},${y} h${F(16*s)} a${F(6*s)},${F(6*s)} 0 1,1 ${F(12*s)},0 h${F(16*s)} v${F(16*s)} a${F(6*s)},${F(6*s)} 0 1,0 0,${F(12*s)} v${F(16*s)} h${F(-44*s)} Z `;
/* ساعة حيطة عقاربها عند زاوية a (بالدرجات) */
const CLKA=(x,y,r,a)=>CI(x,y,r)+`M${x},${y} V${F(y-r*.7)} M${x},${y} L${F(x+r*.5*Math.sin(a*Math.PI/180))},${F(y-r*.5*Math.cos(a*Math.PI/180))} `;
/* قمر */
const MOON=(x,y,r)=>`M${x},${F(y-r)} A${r},${r} 0 1,0 ${x},${F(y+r)} A${F(r*.7)},${F(r)} 0 1,1 ${x},${F(y-r)} Z `;
/* علامة كتمان (صباع على بُق) */
const HUSH=(x,y,s=1)=>CI(x,y,+F(18*s))+`M${F(x-7*s)},${F(y+6*s)} h${F(14*s)} M${x},${F(y-14*s)} V${F(y+16*s)} `;
/* وش سكيتش للخطابي والكيلاني (رسم تخيّلي) */
function KHAT(o,x,y,h,lab){P(o,MAN(x,y,h),N,3,.45);P(o+.12,TURBA(x,y,h,1.5),N,3,.25,'#fff');P(o+.22,BEARDA(x,y,h,1.1),N,2.5,.25,'#6b5a4a');if(lab!==false)W(o+.25,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
function KILA(o,x,y,h,lab){P(o,MAN(x,y,h),N,3,.45);P(o+.12,TARB(x,y+2,h/90),R,3,.25,'#E58A7F');P(o+.2,TIE(x,y,h),N,2.5,.2,N);P(o+.25,MUST2(x,y,h),N,3,.2);if(lab!==false)W(o+.25,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* ميزان صغير بكفتين (t ميل) */
const MBL=(x,y,w,t)=>SBAL(x,y,w,t);

/* ---------- إضافات الدرس ١١: موبايل الدرس ٨ (نفس الرسمة بالظبط: L8A_p1)، والجروبات، والدواير التلاتة، والقارات ---------- */
const WFC='#2E86C1',SCRC='#EAF4FB';
/* ألوان الدواير: العربية أحمر، الإفريقية دهبي، الإسلامية أخضر · معسكرين الحرب الباردة: الشرقي بنفسجي، والغربي أزرق */
const ARB=R,LAR=LRD,AFR=BRN,LAF=PAP,ISL=G,LIS=LGN,EAC=PUR,LEA=LPU,WEC=FRN,LWE=LFR;
/* موبايل الدرس ٨: x,y الركن الشمال-العلوي */
const PH8=(x,y,w,h)=>RR(x,y,w,h,Math.round(Math.min(w,h)*.14))+RC(x+6,y+16,w-12,h-34)+`M${F(x+w/2-8)},${y+h-9} h16 `;
/* موبايل مرسوم: الإطار + الشاشة + علم مصر صغير على الشاشة (لو fl) */
function PHO(o,x,y,w,h,fl){P(o,PH8(x,y,w,h),N,Math.max(2,Math.min(4,w/22)),.4,'#fff');P(o+.12,RC(x+6,y+16,w-12,h-34),WFC,2,.2,SCRC);
 if(fl!==false){const fw=+F((w-12)*.56),fh=+F(Math.min(fw*.62,(h-34)*.4)),fx=+F(x+w/2-fw/2),fy=+F(y+16+(h-34)/2-fh/2),s3=+F(fh/3);
  P(o+.2,RC(fx,fy,fw,s3),R,1.5,.15,R);P(o+.24,RC(fx,+F(fy+s3),fw,s3),GR,1.5,.15,'#fff');P(o+.28,RC(fx,+F(fy+2*s3),fw,s3),N,1.5,.15,N)}}
/* الموبايل على تلات رجلين: x,y ركن الموبايل، والرجلين تحت منه بطول L */
const LEG=(x,y,w,h,L,i,sp)=>{const bx=+F(x+w*(.2+.3*i)),by=y+h,ex=+F(x+w/2+(i-1)*(sp||w*.95));return `M${bx},${by} L${ex},${by+L} M${F(ex-12)},${by+L} h24 `};
/* فقاعة جروب: x,y الركن، w,h + ديل + تلات راسات صغيرة */
const GRPB=(x,y,w,h)=>RR(x,y,w,h,+F(Math.min(w,h)*.3))+`M${F(x+w*.3)},${y+h} l-8,14 l20,-14 `;
const GRPH=(x,y,w,h)=>{const r=+F(Math.min(w,h)*.14);return [-1,0,1].map(i=>CI(+F(x+w/2+i*r*2.6),+F(y+h*.42),r)+`M${F(x+w/2+i*r*2.6-r*1.3)},${F(y+h*.42+r*2.4)} q${F(r*1.3)},${F(-r*1.6)} ${F(r*2.6)},0 `).join('')};
function GRP(o,x,y,w,h,col,fill){P(o,GRPB(x,y,w,h),col,3,.3,fill||'#fff');P(o+.12,GRPH(x,y,w,h),col,2,.25)}
/* نقط الباسورد */
const PWD=(x,y,n=4,g=16,r=5)=>PT(n).map(i=>CI(+F(x-i*g),y,r)).join('');
/* شاشة قفل: قفل فوق ونقط باسورد تحته جوّه مستطيل */
function LOCKS(o,x,y,s){P(o,RR(x-46*s,y-50*s,92*s,100*s,12*s),N,3,.3,'#fff');P(o+.1,LOCK(x,y-28*s,1.3*s),YD,3,.3,LYL);P(o+.2,PWD(x+24*s,y+30*s,4,16*s,5*s),N,2,.2,N)}
/* نرد */
const DICE=(x,y,s=1)=>RR(+F(x-26*s),+F(y-26*s),+F(52*s),+F(52*s),+F(9*s))+[[-13,-13],[0,0],[13,13],[13,-13],[-13,13]].map(([a,b])=>CI(+F(x+a*s),+F(y+b*s),+F(4*s))).join('');
/* خريطة إفريقيا سكيتش (بنفس إسقاط GXY) */
const AFRP=[[-17,21],[-16,28],[-10,30],[-6,36],[10,37],[11,34],[20,31],[25,31.6],[32,31.5],[34,28],[39,21],[43,12],[51,11.5],[47,5],[40,-3],[40,-11],[35,-24],[32,-29],[26,-34],[20,-35],[18,-31],[12,-17],[13,-6],[9,4],[-4,5],[-8,4],[-13,8],[-17,14]];
const EURP=[[-9,37],[-9,43],[-2,44],[-5,48],[2,51],[8,54],[10,58],[20,60],[30,60],[40,55],[42,46],[36,41],[26,40],[22,37],[16,38],[12,44],[8,44],[3,42],[0,38.5]];
const ASIP=[[35,36],[36,42],[42,46],[52,47],[62,50],[78,52],[82,40],[78,25],[72,20],[66,25],[57,25],[56,22],[60,22],[55,17],[52,15],[44,12.5],[43,16],[39,21],[35,28],[34.5,31.5]];
/* تلات قارات: k = مقياس، x,y أصل GXY · بيرجع {af,eu,as,eg:[x,y]} */
const CONT=(x,y,s)=>({af:GPATH(AFRP,x,y,s),eu:GPATH(EURP,x,y,s),as:GPATH(ASIP,x,y,s),eg:GXY(30,27,x,y,s),eb:GPATH(CTR['مصر'],x,y,s)});
const AFRI=(x,y,s)=>GPATH(AFRP,x,y,s);
/* شخص بنضارة (جمال حمدان) وكتاب في إيده */
function HAMD(o,x,y,h,lab){P(o,MAN(x,y,h),N,3,.5);const r=h*.15;P(o+.15,CI(+F(x-r*.45),+F(y+r*1.05),+F(r*.32))+CI(+F(x+r*.45),+F(y+r*1.05),+F(r*.32))+`M${F(x-r*.13)},${F(y+r*1.05)} h${F(r*.26)}`,N,2,.2);
 P(o+.25,RC(+F(x+h*.12),+F(y+h*.36),+F(h*.26),+F(h*.3)),BRN,2.5,.25,PAP);if(lab!==false)W(o+.3,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* حَكَم بصفارة */
const REFW=(x,y,s=1)=>EL(x,y,+F(8*s),+F(5*s))+`M${F(x+8*s)},${y} h${F(10*s)}`;
/* بندقية صغيرة على شكل خط */
/* سلة سنابل */
const BASK=(x,y,s=1)=>`M${F(x-40*s)},${F(y-30*s)} h${F(80*s)} l${F(-10*s)},${F(30*s)} h${F(-60*s)} Z `+[-24,-8,8,24].map(d=>`M${F(x+d*s)},${F(y-30*s)} l${F(d*.4*s)},${F(-34*s)} `).join('');
/* صخرة وموجة بتتكسر */
const ROCK=(x,y,s=1)=>`M${F(x-50*s)},${y} l${F(10*s)},${F(-40*s)} l${F(30*s)},${F(-20*s)} l${F(30*s)},${F(10*s)} l${F(20*s)},${F(50*s)} Z `;
/* علامتين «اتقرت» */
const SEEN=(x,y,s=1)=>TICK(x,y,s)+TICK(+F(x+7*s),y,s);
/* برق صغير بين حاجتين */
const ZAP=(x,y,s=1)=>`M${F(x+6*s)},${F(y-20*s)} l${F(-12*s)},${F(18*s)} h${F(12*s)} l${F(-12*s)},${F(22*s)} `;
/* تروس تلاتة */
const GEAR3=(x,y,r)=>GEAR(x,y,r)+GEAR(+F(x-r*2.3),+F(y+r*.5),+F(r*.8))+GEAR(+F(x+r*2.2),+F(y+r*.6),+F(r*.75));
/* أيقونة جورنال صغير */
const NPAP=(x,y,s=1)=>NEWS(+F(x-30*s),+F(y-22*s),+F(60*s),+F(44*s));
/* ترابيزة مؤتمر بكراسي (من الجنب) */
const CONF=(x,y,s=1)=>`M${F(x-50*s)},${y} h${F(100*s)} M${F(x-40*s)},${y} v${F(30*s)} M${F(x+40*s)},${y} v${F(30*s)} `+[-56,56].map(d=>`M${F(x+d*s)},${F(y-24*s)} v${F(54*s)} M${F(x+d*s)},${F(y+6*s)} h${F(-Math.sign(d)*16*s)} v${F(24*s)} `).join('');
/* مركب بعثات: SHIP + راسات صغيرة */
const BOATK=(x,y,s=1)=>`M${F(x-60*s)},${y} h${F(120*s)} l${F(-18*s)},${F(24*s)} h${F(-84*s)} Z `+[-30,0,30].map(d=>CI(+F(x+d*s),+F(y-14*s),+F(7*s))+`M${F(x+d*s)},${F(y-7*s)} v${F(7*s)} `).join('');
/* بيت بقفل */
const LHOUSE=(x,y,s=1)=>BHOUSE(x,y,s);
/* شنطة تقيلة على الضهر */
const BPACK=(x,y,s=1)=>RR(+F(x-18*s),+F(y-26*s),+F(36*s),+F(46*s),+F(8*s))+`M${F(x-10*s)},${F(y-6*s)} h${F(20*s)}`;
/* ميزان بإبرة في النص (عدم الانحياز) */
const NBAL=(x,y,s=1)=>`M${F(x-50*s)},${y} h${F(100*s)} M${x},${y} v${F(-50*s)} M${F(x-50*s)},${y} l${F(-12*s)},${F(24*s)} h${F(24*s)} Z M${F(x+50*s)},${y} l${F(-12*s)},${F(24*s)} h${F(24*s)} Z M${F(x-12*s)},${F(y+40*s)} h${F(24*s)} M${x},${y} v${F(40*s)} `;
/* إيدين ماسكين في بعض */
const HSHK=(x,y,s=1)=>`M${F(x-60*s)},${F(y+6*s)} h${F(30*s)} q${F(14*s)},${F(-14*s)} ${F(30*s)},${F(-6*s)} l${F(10*s)},${F(8*s)} M${F(x+60*s)},${F(y-6*s)} h${F(-30*s)} q${F(-14*s)},${F(16*s)} ${F(-30*s)},${F(8*s)} l${F(-8*s)},${F(-8*s)} `+EL(x,y,+F(16*s),+F(10*s));
/* إيد ممدودة لعلم مرفوع */
function HFLAG(o,x,y,s,c){P(o,`M${F(x+60*s)},${F(y+10*s)} q${F(-30*s)},${F(-4*s)} ${F(-46*s)},${F(-14*s)}`,N,3,.25);P(o+.08,HAND(+F(x+8*s),+F(y+2*s),.9*s),N,2.5,.2,SKIN);P(o+.15,FLAG(+F(x-14*s),+F(y+20*s),.9*s),c||G,3,.3,c?null:LGN)}
/* فقاعة رسايل صغيرة */
const MSG=(x,y,s=1)=>RR(+F(x-14*s),+F(y-9*s),+F(28*s),+F(18*s),+F(6*s))+`M${F(x-6*s)},${F(y+9*s)} l${F(-4*s)},${F(6*s)} l${F(10*s)},${F(-6*s)} `;
/* سماعة إذاعة (البوق) */
const SPKR=(x,y,s=1)=>HORN(x,y,s);

/* ---------- رسومات الدرس ١١ المشتركة (من محتوى L11A) ---------- */
const LGX=(x,w,i,sp)=>+F(x+w/2+(i-1)*sp);
function TRI(o,x,y,w,h,L,sp,dt){PHO(o,x,y,w,h);PT(3).forEach(i=>P(o+.3+i*(dt==null?.12:dt),LEG(x,y,w,h,L,i,sp),N,4,.3));return PT(3).map(i=>[LGX(x,w,i,sp),y+h+L])}
function ICMAP(o,x,y,s){const C=CONT(+F(x-300*s),+F(y-200*s),s);P(o,C.af,AFR,2,.3,LAF);P(o+.08,C.eu,N,2,.3,'#fff');P(o+.12,C.as,N,2,.3,'#fff');P(o+.2,CI(C.eg[0],C.eg[1],5),R,2,.2,R)}
function ICDEC(o,x,y,s){P(o,HAND(x,y,1.6*s),N,3,.3,SKIN);P(o+.1,RC(+F(x-16*s),+F(y-58*s),+F(32*s),+F(40*s)),N,2.5,.25,'#fff');P(o+.15,`M${F(x-10*s)},${F(y-48*s)} h${F(20*s)} M${F(x-10*s)},${F(y-38*s)} h${F(20*s)} M${F(x-10*s)},${F(y-28*s)} h${F(12*s)}`,GR,2,.2)}
function ICSPK(o,x,y,s){P(o,SPK(+F(x-4*s),+F(y-2*s),1.5*s),PUR,3,.3,LPU);P(o+.1,ARC(+F(x+36*s),+F(y+4*s),+F(22*s),-.8,.8)+ARC(+F(x+36*s),+F(y+4*s),+F(36*s),-.8,.8),PUR,3,.25)}
const VC=(x,y,r)=>[[x+r*.55,y-r*.3],[x-r*.55,y-r*.3],[x,y+r*.55]];
const VCOL=[[ARB,LAR],[AFR,LAF],[ISL,LIS]];
function VENN(ts,x,y,r){VC(x,y,r).forEach(([cx,cy],i)=>P(ts[i],CI(+F(cx),+F(cy),r),VCOL[i][0],3,.4,null))}
const SHSH=(o,x,y,s,c)=>{P(o,SHLD(x,y,1.5*s),GR,3,.3,'#f4f6f5');P(o+.15,SHLD(x,+F(y+8*s),.8*s),c||G,3,.3,LGN)};
const CANAL=(x,y,h)=>`M${x},${y} Q${x+8},${F(y+h*.5)} ${x},${y+h} `;
const BOATS2=(x,y,h)=>PT(3).map(i=>`M${x-8},${F(y+h*(.2+.3*i))} l8,-10 l8,10 Z `).join('');
const AZHS=(x,y,s=1)=>DOME(x,y,s)+MINA(+F(x-50*s),y,.6*s);
/* كرة أرضية متقسمة نصين: يمين = الشرقي (بنفسجي)، شمال = الغربي (أزرق) */
const HALFR=(x,y,r)=>`M${x},${y-r} A${r},${r} 0 0,1 ${x},${y+r} Z `,HALFL=(x,y,r)=>`M${x},${y-r} A${r},${r} 0 0,0 ${x},${y+r} Z `;
/* أيقونات المبادئ الأربعة (مركز x,y، مقاس s) */
const PR4=[(o,x,y,s)=>P(o,NBAL(x,+F(y-4*s),.6*s),N,3,.3,'#fff'),(o,x,y,s)=>HFLAG(o,+F(x-6*s),y,.7*s),(o,x,y,s)=>P(o,HSHK(x,y,.8*s),G,3,.3,LGN),(o,x,y,s)=>{P(o,BHOUSE(x,+F(y+30*s),.7*s),N,3,.3,'#fff');P(o+.1,LOCK(x,+F(y-6*s),.8*s),YD,3,.3,LYL)}];
/* أيقونات أدوات القوة الناعمة الأربعة: إذاعة، صحافة، مؤتمرات، بعثات */
const SP4=[(o,x,y,s)=>P(o,RADIO(x,+F(y+18*s),1.1*s),PUR,3,.3,LPU),(o,x,y,s)=>P(o,NPAP(x,y,1*s),N,3,.3,'#fff'),(o,x,y,s)=>P(o,CONF(x,y,.6*s),BRN,3,.3),(o,x,y,s)=>P(o,BOATK(x,+F(y+10*s),.6*s),BLU,3,.3,LBL)];

/* ---------- إضافات الدرس ١٢: صاحبك اللي موبايله اتخطف، وأنواع الدعم الأربعة، وخرايط الجزائر واليمن وتونس وجنوب إفريقيا ---------- */
/* إيد بكُم عسكري بتخطف (نفس رسمة L8A_p1 = L11B_p2) */
const GRABA=(x,y,s=1)=>RC(+F(x+16*s),+F(y-14*s),+F(110*s),+F(28*s))+`M${F(x+30*s)},${F(y-14*s)} v${F(28*s)} M${F(x+38*s)},${F(y-14*s)} v${F(28*s)} `;
const GRABH=(x,y,s=1)=>`M${F(x+16*s)},${F(y-12*s)} q${F(-22*s)},${F(-4*s)} ${F(-26*s)},${F(6*s)} q${F(10*s)},${F(2*s)} ${F(14*s)},${F(4*s)} q${F(-14*s)},${F(6*s)} ${F(-12*s)},${F(12*s)} q${F(12*s)},0 ${F(24*s)},${F(2*s)} Z `;
function SNATCH(o,x,y,s=1){P(o,GRABA(x,y,s),OLV,3,.3,LOL);P(o+.1,GRABH(x,y,s),N,3,.2,SKIN)}
/* موبايل صاحبك المخطوف: موبايل (من غير علم مصر) وإيد خاطفة على جنبه اليمين */
function PHX(o,x,y,w,h){PHO(o,x,y,w,h,false);SNATCH(o+.2,+F(x+w*.75),+F(y+h*.55),w/70)}
/* خرايط إضافية بنفس إسقاط GXY */
CTR['يمن']=[[42.6,16.4],[43.5,12.7],[45,12.8],[48.7,14],[52.2,15.6],[53.1,16.6],[52,19],[49,18.6],[47,17],[44,17.4]];
CTR['تونس']=[[8.6,36.9],[10.2,37.2],[11,35.5],[10.2,34],[11.5,33.1],[10.2,30.8],[9.5,30.2],[8.3,34]];
GPT['يمن']=[47,15.5];GPT['قاهرة']=[31.2,30];
const SAFP=[[17,-29],[20,-22],[27,-22],[32,-24],[33,-27],[30,-31],[26,-34],[20,-35],[18,-32]];
/* نجمة القاهرة على خريطة (x,y,s أصل GXY) */
const CAIRO=(x,y,s)=>{const [cx,cy]=GXY(31.2,30,x,y,s);return [cx,cy]};
/* درع مصر ونار قريبة منه */
function SHFIRE(o,x,y,s,fo){P(o,SHLD(x,y,s),G,3,.3,LGN);P(o+.1,CTRYB('مصر',+F(x-22*s),+F(y-36*s),.9*s),G,2,.2,'#fff');if(fo!=null)P(fo,FIRE(+F(x-80*s),+F(y+30*s),.9*s),R,3,.3,LRD)}
/* أسهم داخلة على نقطة من كل ناحية (القِبلة) */
const INARR=(x,y,r1,r2,n)=>PT(n).map(i=>{const a=i*2*Math.PI/n-Math.PI/2;return ARW(+F(x+r2*Math.cos(a)),+F(y+r2*Math.sin(a)),+F(x+r1*Math.cos(a)),+F(y+r1*Math.sin(a)),7)}).join('');
const OUTARR=(x,y,r1,r2,n,a0=0)=>PT(n).map(i=>{const a=a0+i*2*Math.PI/n;return ARW(+F(x+r1*Math.cos(a)),+F(y+r1*Math.sin(a)),+F(x+r2*Math.cos(a)),+F(y+r2*Math.sin(a)),7)}).join('');
/* أيقونات أنواع الدعم الأربعة (مركز x,y، مقاس s): ٠ سياسي: طالبين قدام باب مكتب · ١ عسكري: طالبين كتف في كتف · ٢ إعلامي: موجة فويس نوت لفقاعات جروبات · ٣ ثقافي: طالبين قدامهم كتاب */
const SC4=[N,OLV,PUR,G],SF4=['#fff',LOL,LPU,LGN];
const VWAVE=(x,y,s=1)=>PT(7).map(i=>{const h=[8,18,28,16,24,12,6][i]*s;return `M${F(x-30*s+i*10*s)},${F(y-h/2)} v${F(h)} `}).join('');
const S4=[
 (o,x,y,s)=>{P(o,RC(+F(x+6*s),+F(y-46*s),+F(36*s),+F(64*s))+CI(+F(x+34*s),+F(y-12*s),+F(3*s)),N,3,.3,'#fff');P(o+.1,MAN(+F(x-14*s),+F(y-40*s),+F(58*s))+MAN(+F(x-38*s),+F(y-40*s),+F(58*s)),N,3,.3)},
 (o,x,y,s)=>{P(o,MAN(+F(x+12*s),+F(y-44*s),+F(64*s))+MAN(+F(x-12*s),+F(y-44*s),+F(64*s)),OLV,3,.3);P(o+.1,`M${F(x-4*s)},${F(y-16*s)} h${F(8*s)}`,OLV,5,.2)},
 (o,x,y,s)=>{P(o,VWAVE(+F(x+14*s),y,s),PUR,3,.3);P(o+.1,GRPB(+F(x-46*s),+F(y-42*s),+F(26*s),+F(18*s))+GRPB(+F(x-48*s),+F(y+6*s),+F(26*s),+F(18*s)),PUR,2.5,.25,LPU)},
 (o,x,y,s)=>{P(o,MAN(+F(x+26*s),+F(y-44*s),+F(56*s))+MAN(+F(x-26*s),+F(y-44*s),+F(56*s)),G,3,.3);P(o+.1,OBOOK(x,+F(y-4*s),.7*s),G,3,.3,LGN)}];
/* كارت صغير بأيقونة نوع دعم */
function S4BOX(o,k,x,y,w,h){P(o,RR(+F(x-w/2),+F(y-h/2),w,h,10),SC4[k],2.5,.3,SF4[k]);S4[k](o+.1,x,y+h*.12,Math.min(w,h)/100)}
/* راجل بشنطة (طالب) قدام قبة الأزهر: هواري بومدين، رسم تخيّلي */
function BOUM(o,x,y,h,lab){P(o,AZHS(+F(x+h*.9),+F(y+h),h/110),GD,3,.4,'#fff');KID(o+.2,x,y,h);if(lab!==false)W(o+.3,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* علم الجزائر صغير (نصين: أخضر وأبيض، وهلال أحمر) */
function DZFLAG(o,x,y,s){P(o,`M${x},${y} V${F(y-60*s)}`,N,3,.2);P(o+.05,RC(+F(x-46*s),+F(y-60*s),+F(23*s),+F(30*s)),G,2,.2,G);P(o+.1,RC(+F(x-23*s),+F(y-60*s),+F(23*s),+F(30*s)),GR,2,.2,'#fff');P(o+.15,ARC(+F(x-23*s),+F(y-45*s),+F(8*s),1.2,5.1),R,2.5,.2)}
/* وش صغير بودان */
const EARF=(x,y,r)=>FACE(x,y,r,1)+`M${F(x-r)},${F(y-r*.2)} q${F(-r*.35)},${F(r*.2)} 0,${F(r*.45)} M${F(x+r)},${F(y-r*.2)} q${F(r*.35)},${F(r*.2)} 0,${F(r*.45)} `;
/* عمود مساعدات */
const BARS=(x,y,hs,w=26,g=12)=>hs.map((h,i)=>RC(x+i*(w+g),y-h,w,h)).join('');
/* SAYW + السنين: السنة المنطوقة كلام («ألف وتسعمية ستة وخمسين») بتتكتب أرقام («١٩٥٦م») على آخر كلمة فيها، وبنفس لون hl لو موجود (وإلا أحمر) */
const YR12={'ألف وتسعمية ستة وخمسين':'١٩٥٦م','ألف وتمنمية وتلاتين':'١٨٣٠م'};
function SAYWY(x,y,sz,col,text,o={}){const ts=FIND(text,o.n),ws=text.split(/\s+/).filter(w=>NRM(w)),its=[];
 for(let i=0;i<ws.length;i++){let hit=null;for(const k in YR12){const kw=k.split(' ');if(kw.every((w,j)=>ws[i+j]&&NRM(ws[i+j])==w)){hit=[k,kw.length];break}}
  if(hit){const last=ws[i+hit[1]-1];its.push([YR12[hit[0]]+last.replace(/^[^،.؟:»]*/,''),ts[i+hit[1]-1],o.yc||R]);i+=hit[1]-1}else its.push([ws[i],ts[i],null])}
 const mw=o.w||960,lh=o.lh||Math.round(sz*1.45),hl=o.hl||{};let cw=o.cont?(o.cw||0):0,first=!o.cont,yy=y;
 its.forEach(([w,t0,yc])=>{const ew=(NRM(w).length+(w.length-NRM(w).length)*.6)*sz*.48+sz*.5,c=yc||hl[NRM(w)]||hl[w]||col,t=t0+(o.dt||0);
  if(!first&&cw+ew>mw){yy+=lh;cw=0;first=true}
  if(first){W(t,x,yy,w,sz,c);first=false}else WC(t,w,c);cw+=ew});return yy}

/* ---------- إضافات الدرس ١٤: دوري المدرسة (الكورة)، والفريقين بتيشيرتات، وخنادق، ولوحة تبديل، والشخصيات (رسم تخيّلي) ---------- */
/* ألوان الفريقين: دول الوسط بنفسجي، دول الوفاق أزرق */
const CEN='#7A3E9D',LCE='#EEE1F5',ENT='#2C6FB0',LEN='#DCEAF7',GRASS='#E4F3E4';
/* ملعب من فوق بخضرة: x,y الركن الشمال فوق */
function PITCH(o,x,y,w,h){P(o,RR(x,y,w,h,8),G,3,.5,GRASS);P(o+.15,`M${F(x+w/2)},${y} v${h} `+CI(+F(x+w/2),+F(y+h/2),+F(h*.16))+RC(x,+F(y+h*.3),+F(w*.08),+F(h*.4))+RC(+F(x+w*.92),+F(y+h*.3),+F(w*.08),+F(h*.4)),G,2,.4)}
/* لاعب بتيشيرت فريق (من قدام): x المنتصف، y أعلى الراس */
function PLY(o,x,y,h,col,fill){P(o,MAN(x,y,h),N,2.5,.3);P(o+.08,SHIRT(x,+F(y+h*.62),h/95),col,2.5,.2,fill||col)}
/* لاعب واسمه على ضهره (تحته) */
function PLYN(o,x,y,h,col,fill,name,sz,on){PLY(o,x,y,h,col,fill);if(name)W(on==null?o+.2:on,x,+F(y+h+22),name,sz||17,col,'middle')}
/* كورة */
const BALLP=(x,y,r)=>BALL(x,y,r);
/* قايم جون (من الجنب): x الخط، y الأرض، h الطول */
const GOALP=(x,y,h,w=60)=>`M${x},${y} V${y-h} H${x-w} M${x},${y-h} l${-w*.6},${h} `+PT(4).map(i=>`M${F(x-w*.15*(i+1))},${y-h} l${F(-w*.1)},${h} `).join('');
/* لوحة نتيجة: x,y الركن، الكتابة جوّاها */
function SCORE(o,x,y,w,txt,col){P(o,RR(x,y,w,56,8),N,3,.3,'#203040');W(o+.15,+F(x+w/2),y+42,txt,34,col||Y,'middle')}
/* ساعة ماتش: دايرة وعقربين؛ a = زاوية العقرب الكبير (راديان) */
const CLKM=(x,y,r,a)=>CI(x,y,r)+`M${x},${y} L${F(x+r*.8*Math.cos(a))},${F(y+r*.8*Math.sin(a))} M${x},${y} L${F(x+r*.45)},${F(y-r*.2)} `;
/* ربع ساعة متلوّن */
const QSEC=(x,y,r)=>`M${x},${y} V${y-r} A${r},${r} 0 0,1 ${x+r},${y} Z`;
/* خندقين متقابلين وسلك شايك في النص: x,y الركن الشمال فوق، w العرض */
function TRENCH(o,x,y,w,s=1){const h=+F(34*s);P(o,`M${x},${y} h${w} v${h} h${-w} Z M${x},${F(y+h+70*s)} h${w} v${h} h${-w} Z`,BRN,3,.4,PAP);
 P(o+.2,PT(Math.max(3,Math.round(w/60))).map(i=>{const xx=+F(x+20+i*58*s);return `M${xx},${F(y+h+35*s)} l${F(12*s)},${F(-10*s)} l${F(12*s)},${F(10*s)} l${F(12*s)},${F(-10*s)} l${F(12*s)},${F(10*s)} `}).join(''),GR,2,.3)}
/* خوذة عسكري (نص دايرة بحافة) */
const HELMW=(x,y,s=1)=>HELM(x,y,s);
/* بطارية: x,y الركن، k نسبة الشحن */
function BATF(o,x,y,w,h,k,col){P(o,RR(x,y,w,h,6)+RC(x+w,+F(y+h*.3),8,+F(h*.4)),N,3,.3,'#fff');if(k>0)P(o+.15,RC(x+5,y+5,+F((w-10)*k),h-10),col||(k<.3?R:G),2,.2,col||(k<.3?R:G))}
/* لوحة تبديل: سهم أحمر لتحت (خروج) وسهم أخضر لفوق (دخول). x,y الركن */
function SUBB(o,x,y,w,h){P(o,RR(x,y,w,h,8),N,3,.3,'#203040');P(o+.1,ARW(+F(x+w*.72),y+14,+F(x+w*.72),y+h-14,10),R,6,.3);P(o+.2,ARW(+F(x+w*.28),y+h-14,+F(x+w*.28),y+14,10),G,6,.3)}
/* صفّارة */
const WHIST=(x,y,s=1)=>EL(x,y,+F(14*s),+F(10*s))+RC(+F(x+10*s),+F(y-10*s),+F(20*s),+F(8*s));
/* شمعة */
const CANDLE=(x,y,s=1)=>RC(+F(x-6*s),+F(y-30*s),+F(12*s),+F(30*s))+`M${x},${F(y-30*s)} q${F(-6*s)},${F(-10*s)} 0,${F(-18*s)} q${F(6*s)},${F(8*s)} 0,${F(18*s)} `;
/* طبق: x,y المنتصف */
const PLATE=(x,y,s=1)=>EL(x,y,+F(44*s),+F(16*s))+EL(x,y,+F(26*s),+F(9*s));
/* طبق مكسور: نصين متباعدين وشرخ */
const PLATEB=(x,y,s=1)=>`M${F(x-4*s)},${F(y-16*s)} A${F(44*s)},${F(16*s)} 0 0,0 ${F(x-6*s)},${F(y+16*s)} l${F(6*s)},${F(-10*s)} l${F(-8*s)},${F(-8*s)} Z M${F(x+8*s)},${F(y-16*s)} A${F(44*s)},${F(16*s)} 0 0,1 ${F(x+6*s)},${F(y+16*s)} l${F(8*s)},${F(-12*s)} l${F(-8*s)},${F(-6*s)} Z `;
/* مدفع تقيل: x المنتصف، y الأرض */
const CANNON=(x,y,s=1)=>CI(+F(x+14*s),+F(y-14*s),+F(14*s))+`M${F(x+4*s)},${F(y-24*s)} L${F(x-60*s)},${F(y-48*s)} l${F(4*s)},${F(-10*s)} L${F(x+20*s)},${F(y-38*s)} Z M${F(x-14*s)},${y} h${F(56*s)} `;
/* غواصة */
const SUBM=(x,y,s=1)=>EL(x,y,+F(56*s),+F(14*s))+RC(+F(x-10*s),+F(y-28*s),+F(22*s),+F(16*s))+`M${F(x+2*s)},${F(y-28*s)} v${F(-10*s)} h${F(10*s)} `;
/* طيارة بجناحين قديمة */
const BIPL=(x,y,s=1)=>`M${F(x-50*s)},${y} h${F(84*s)} l${F(14*s)},${F(-6*s)} l${F(-14*s)},${F(-6*s)} h${F(-84*s)} Z M${F(x-6*s)},${F(y-6*s)} v${F(-16*s)} M${F(x+18*s)},${F(y-6*s)} v${F(-16*s)} M${F(x-24*s)},${F(y-22*s)} h${F(56*s)} M${F(x-24*s)},${F(y+10*s)} h${F(56*s)} M${F(x-50*s)},${F(y-14*s)} v${F(20*s)} `;
/* سحابة غاز */
const GASC=(x,y,s=1)=>CLOUD(x,y,s);
/* سيف بحدّين: x,y المسكة، طالع لفوق */
const SWD2=(x,y,s=1)=>`M${x},${y} v${F(-24*s)} M${F(x-20*s)},${F(y-24*s)} h${F(40*s)} M${F(x-9*s)},${F(y-24*s)} L${F(x-9*s)},${F(y-130*s)} L${x},${F(y-150*s)} L${F(x+9*s)},${F(y-130*s)} L${F(x+9*s)},${F(y-24*s)} M${x},${F(y-30*s)} V${F(y-140*s)} `;
/* شوال قمح */
const WSACK=(x,y,s=1)=>SACK(x,y,s);
/* عسكري بقبعة (بريطاني): MAN + HAT */
function BSOL(o,x,y,h){P(o,MAN(x,y,h),N,3,.35);P(o+.1,HAT(x,y+3,h/110),N,3,.25,N)}
/* فرانز فرديناند (رسم تخيّلي): بدلة عسكرية بزراير وبرنيطة بريش */
function FRANZ(o,x,y,h){P(o,MAN(x,y,h),N,3,.5);const r=h*.15;P(o+.15,`M${F(x-r*1.2)},${F(y+r*.3)} h${F(r*2.4)} v${F(-r*.7)} h${F(-r*2.4)} Z`,N,2.5,.2,N);
 P(o+.22,`M${F(x+r*.6)},${F(y-r*.4)} q${F(r*1.2)},${F(-r*1.6)} ${F(r*.4)},${F(-r*2.4)} q${F(r*.2)},${F(r*1.3)} ${F(-r*.9)},${F(r*2.2)}`,G,2.5,.25,LGN);
 P(o+.3,PT(3).map(i=>CI(+F(x+r*.35),+F(y+h*(.42+i*.08)),2.5)).join('')+`M${F(x-h*.12)},${F(y+h*.38)} l${F(h*.1)},${F(h*.06)}`,YD,2,.2,Y);W(o+.35,x,+F(y+h+20),'رسم تخيّلي',14,GR,'middle')}
/* شخص بطربوش (الخديو/السلطان) + رسم تخيّلي */
function TARBP(o,x,y,h){PERS(o,x,y,h,N,'t',true)}
/* سلك شايك قصير */
const WIRE=(x,y,w)=>PT(Math.round(w/24)).map(i=>`M${x+i*24},${y} l12,-10 l12,10 `).join('');
/* كرسي من الجنب: x,y الأرض */
const CHS2=(x,y,s=1)=>`M${F(x-20*s)},${y} v${F(-40*s)} h${F(40*s)} M${F(x+20*s)},${y} v${F(-40*s)} M${F(x-20*s)},${F(y-40*s)} v${F(-40*s)} `;
/* SAYW + السنين: السنة المنطوقة كلام بتتكتب أرقام على آخر كلمة فيها (بالأحمر لو مفيش لون) */
const YR14={'ألف وتسعمية خمستاشر لستاشر':'١٩١٥–١٩١٦م','ألف وتسعمية سبعتاشر لتمنتاشر':'١٩١٧–١٩١٨م','لألف وتسعمية ستاشر':'لـ١٩١٦م','لألف وتسعمية تمنتاشر':'لـ١٩١٨م',
 'ألف وتسعمية أربعتاشر':'١٩١٤م','ألف وتسعمية خمستاشر':'١٩١٥م','ألف وتسعمية ستاشر':'١٩١٦م','ألف وتسعمية سبعتاشر':'١٩١٧م','ألف وتسعمية تمنتاشر':'١٩١٨م','ألف وتسعمية تسعتاشر':'١٩١٩م','ألف وتسعمية عشرين':'١٩٢٠م','ألف وتمنمية اتنين وتمانين':'١٨٨٢م'};
const YR14K=Object.keys(YR14).sort((a,b)=>b.split(' ').length-a.split(' ').length);
function SAYX(x,y,sz,col,text,o={}){const ts=FIND(text,o.n),ws=text.split(/\s+/).filter(w=>NRM(w)),its=[];
 for(let i=0;i<ws.length;i++){let hit=null;for(const k of YR14K){const kw=k.split(' ');if(kw.every((w,j)=>ws[i+j]&&NRM(ws[i+j])==w)){hit=[k,kw.length];break}}
  if(hit){const last=ws[i+hit[1]-1];its.push([YR14[hit[0]]+last.replace(/^[^،.؟:»]*/,''),ts[i+hit[1]-1],o.yc||R]);i+=hit[1]-1}else its.push([ws[i],ts[i],null])}
 const mw=o.w||960,lh=o.lh||Math.round(sz*1.45),hl=o.hl||{};let cw=o.cont?(o.cw||0):0,first=!o.cont,yy=y;
 its.forEach(([w,t0,yc])=>{const ew=(NRM(w).length+(w.length-NRM(w).length)*.6)*sz*.48+sz*.5,c=yc||hl[NRM(w)]||hl[w]||col,t=t0+(o.dt||0);
  if(!first&&cw+ew>mw){yy+=lh;cw=0;first=true}
  if(first){W(t,x,yy,w,sz,c);first=false}else WC(t,w,c);cw+=ew});return yy}
/* خريطة أوروبا سكيتش (EURP بإسقاط GXY) */
const EUR=(x,y,s)=>GPATH(EURP,x,y,s);
/* نقطة دولة على أوروبا (lon,lat) */
const EUP=(lon,lat,x,y,s)=>GXY(lon,lat,x,y,s);
/* كرة أرضية بأسهم طالعة */
function GLOBEA(o,x,y,r){P(o,GLOBE(x,y,r),BLU,3,.4,LBL);P(o+.2,OUTARR(x,y,+F(r*.3),+F(r*1.25),5,-.6),R,3,.3)}
/* مصنع طالع منه مدفع */
function FACTC(o,x,y,s){P(o,FACT(x,y,s),N,3,.35,'#fff');P(o+.15,CANNON(+F(x-90*s),y,.6*s),N,3,.3,GHO)}
/* سلحفاة صغيرة */
const TURT=(x,y,s=1)=>`M${F(x-30*s)},${y} a${F(30*s)},${F(22*s)} 0 0,1 ${F(60*s)},0 Z `+CI(+F(x+38*s),+F(y-8*s),+F(8*s))+`M${F(x-20*s)},${y} v${F(8*s)} M${F(x+16*s)},${y} v${F(8*s)} `;
/* حيطة طوب */
const BRK=(x,y,w,h)=>BRICKS(x,y,w,h,3);
/* تاج */
const CRWN=(x,y,s=1)=>CROWN(x,y,s);
/* جرس مدرسة: x المنتصف، y تحت */
const BELL=(x,y,s=1)=>`M${F(x-30*s)},${y} q${F(4*s)},${F(-10*s)} ${F(6*s)},${F(-34*s)} q${F(4*s)},${F(-24*s)} ${F(24*s)},${F(-24*s)} q${F(20*s)},0 ${F(24*s)},${F(24*s)} q${F(2*s)},${F(24*s)} ${F(6*s)},${F(34*s)} Z `+CI(x,+F(y+6*s),+F(6*s));

/* ---------- إضافات الدرس ١٧: الملف اللي بيتنقل من مكتب لمكتب (موتيف هادي)، وخرايط فلسطين زي صور الكتاب، والشخصيات (رسم تخيّلي) ---------- */
const FBL='#2F6DB5',LFB='#D6E6F7',PNKM='#F2B8CF',GRM='#BFE3B4',YLM='#F6E39A',ORM='#F4B26B';
/* السنين والأرقام المنطوقة كلام بتتكتب أرقام على آخر كلمة فيها (البادئة و/ل/ف بتفضل) */
const YT17={'خمسة وأربعين':'٤٥','تمانية وأربعين':'٤٨','تلاتة وسبعين':'٧٣','سبعة وأربعين':'٤٧','سبعة وتسعين':'٩٧','تسعة وستين':'٦٩','سبعتاشر':'١٧','عشرين':'٢٠','اتنين وعشرين':'٢٢','تلاتين':'٣٠','تسعة وتلاتين':'٣٩','تسعة وعشرين':'٢٩','ستة وتلاتين':'٣٦','ستة وأربعين':'٤٦','سبعة وتلاتين':'٣٧'};
const NUM17={'اتنين نوفمبر':'٢ نوفمبر','تسعة وعشرين نوفمبر':'٢٩ نوفمبر','أربعتاشر مايو':'١٤ مايو','مية ألف':'١٠٠ ألف','مية واحد وتمانين':'١٨١'};
function YRSPLIT(ws){/* يرجع [[نص، آخر index]] */const out=[];const n=w=>NRM(w);
 for(let i=0;i<ws.length;i++){const m=/^([وفل]?)ألف$/.exec(n(ws[i]));let hit=null;
  if(m&&ws[i+1]&&/^(وتسعمية|وتمنمية|وستمية)$/.test(n(ws[i+1]))){const c={'وتسعمية':'١٩','وتمنمية':'١٨','وستمية':'١٦'}[n(ws[i+1])];
   for(const L of [2,1]){const k=ws.slice(i+2,i+2+L).map(n).join(' ');if(ws[i+1+L]&&YT17[k]){const last=ws[i+1+L];hit=[(m[1]=='ل'?'لـ':m[1])+c+YT17[k]+'م'+last.replace(/^[^،.؟:»]*/,''),i+1+L];break}}}
  if(!hit)for(const k in NUM17){const kw=k.split(' ');if(kw.every((w,j)=>ws[i+j]&&n(ws[i+j]).replace(/^[و]/,'')==w)){const last=ws[i+kw.length-1];hit=[(n(ws[i])[0]=='و'&&kw[0][0]!='و'?'و':'')+NUM17[k]+last.replace(/^[^،.؟:»]*/,''),i+kw.length-1];break}}
  if(hit){out.push([hit[0],i,hit[1]]);i=hit[1]}else out.push([ws[i],i,i])}return out}
/* SAYY = SAYW + السنين أرقام */
function SAYY(x,y,sz,col,text,o={}){const ts=FIND(text,o.n),ws=text.split(/\s+/).filter(w=>NRM(w)),its=YRSPLIT(ws);
 const mw=o.w||960,lh=o.lh||Math.round(sz*1.45),hl=o.hl||{};let cw=o.cont?(o.cw||0):0,first=!o.cont,yy=y;
 its.forEach(([w,a,b])=>{const isY=a!=b||/[٠-٩]/.test(w),ew=(NRM(w).length+(w.length-NRM(w).length)*.6)*sz*.48+sz*.5,c=isY?(o.yc||hl[NRM(w)]||R):(hl[NRM(w)]||hl[w]||col),t=ts[b]+(o.dt||0);
  if(!first&&cw+ew>mw){yy+=lh;cw=0;first=true}
  if(first){W(t,x,yy,w,sz,c);first=false}else WC(t,w,c);cw+=ew});return yy}
/* SAYY بيرجع y الجاي على طول */
const SY=(x,y,sz,col,text,o={})=>SAYY(x,y,sz,col,text,o)+Math.round((o.lh||sz*1.45))+(o.gap==null?6:o.gap);
/* الملف الأزرق: x,y الركن الشمال فوق، w العرض */
const FILEP=(x,y,w=90)=>{const h=Math.round(w*.72);return `M${x},${y} h${F(w*.36)} l${F(w*.08)},${F(-w*.1)} h${F(w*.56)} V${y+h} H${x} Z M${x},${F(y+w*.12)} H${x+w} `};
function FILE(o,x,y,w=90,lab){P(o,FILEP(x,y,w),FBL,3,.4,LFB);if(lab)W(o+.15,+F(x+w/2),+F(y+w*.5),lab,Math.round(w*.22),FBL,'middle')}
/* ختم: مستطيل مدوّر مايل وجوّاه كلمة */
function STMP(o,x,y,txt,sz=20,col=R){const w=Math.round(txt.length*sz*.55+24);P(o,RR(x-w/2,y-sz,w,sz*1.7,6),col,3.5,.3,'#fff');W(o+.1,x,y+Math.round(sz*.3),txt,sz,col,'middle')}
/* ختم مرفوع (المسكة) */
const STHAND=(x,y,s=1)=>STAMP(x,y,s);
/* ترابيزة مكتب بيافطة: x الطرف الشمال، y سطح الترابيزة، w العرض، lab اليافطة */
function DESK17(o,x,y,w,lab,sz=18,col=N){P(o,`M${x},${y} h${w} M${x+10},${y} v44 M${x+w-10},${y} v44 `+RC(x+10,y-6,w-20,6),BRN,3,.35,PAP);if(lab){P(o+.1,RR(+F(x+w/2-lab.length*sz*.3-12),y+10,Math.round(lab.length*sz*.6+24),sz+12,4),col,2,.2,'#fff');W(o+.15,+F(x+w/2),y+sz+15,lab,sz,col,'middle')}}
/* شخص من غير ملامح واقف برّه باب: x المنتصف، y أعلى الراس */
function OUTSIDE(o,x,y,h=90,door=true){if(door)P(o,DOOR(x+30,y-10,+F(h*.55),h+10),BRN,3,.35);P(o+.15,MAN(x,y,h),N,3,.4)}
/* شمسية: x المنتصف، y تحت القبة */
const UMBP=(x,y,r)=>`M${x-r},${y} Q${x-r},${y-r*.95} ${x},${y-r} Q${x+r},${y-r*.95} ${x+r},${y} q${-r/6},${-r*.22} ${-r/3},0 q${-r/6},${-r*.22} ${-r/3},0 q${-r/6},${-r*.22} ${-r/3},0 q${-r/6},${-r*.22} ${-r/3},0 q${-r/6},${-r*.22} ${-r/3},0 q${-r/6},${-r*.22} ${-r/3},0 Z M${x},${y} v${F(r*.8)} q0,${F(r*.18)} ${F(-r*.16)},${F(r*.18)} `;
function UMB(o,x,y,r,col=FBL,fill=LFB){P(o,UMBP(x,y,r),col,3,.4,fill)}
/* وثيقة قديمة بإطار */
const DOCP=(x,y,w,h)=>RC(x,y,w,h)+RC(x+8,y+8,w-16,h-16)+PT(Math.max(2,Math.floor((h-40)/16))).map(i=>`M${x+20},${y+28+i*16} h${F((w-40)*(i%3==2?.6:1))} `).join('');
/* شنطة سفر */
const SUITC=(x,y,s=1)=>RR(+F(x-26*s),+F(y-36*s),+F(52*s),+F(36*s),+F(5*s))+`M${F(x-9*s)},${F(y-36*s)} v${F(-8*s)} h${F(18*s)} v${F(8*s)} M${F(x-26*s)},${F(y-20*s)} h${F(52*s)} `;
/* ورقة أرض */
const LANDP=(x,y,w=60,h=44)=>RC(x,y,w,h)+`M${x+6},${y+h-8} q${F(w*.25)},${-16} ${F(w*.5)},-4 t${F(w*.4)},-6 `;
/* شوال فلوس */
const MONEYB=(x,y,s=1)=>SACK(x,y,s);
/* مبنى بعمدان (مؤسسات) */
const INST=(x,y,s=1)=>TEMPLE(x,y,s);
/* مبنى بأعلام كتير (منظمة دولية) — أعلام سادة من غير رموز */
const UNB=(x,y,s=1)=>`M${F(x-50*s)},${y} V${F(y-50*s)} H${F(x+50*s)} V${y} Z M${F(x-50*s)},${F(y-25*s)} h${F(100*s)} `+PT(4).map(i=>{const fx=+F(x-42*s+i*28*s);return `M${fx},${F(y-50*s)} v${F(-28*s)} h${F(14*s)} v${F(9*s)} h${F(-14*s)} `}).join('');
/* مبنى بقبة هادي (من غير رموز) */
const DOMEB=(x,y,s=1)=>`M${F(x-34*s)},${y} V${F(y-34*s)} H${F(x+34*s)} V${y} Z M${F(x-24*s)},${F(y-34*s)} a${F(24*s)},${F(24*s)} 0 0,1 ${F(48*s)},0 M${F(x-10*s)},${y} v${F(-16*s)} a${F(10*s)},${F(10*s)} 0 0,1 ${F(20*s)},0 v${F(16*s)} `;
const BLDG2=(x,y,s=1)=>`M${F(x-30*s)},${y} V${F(y-46*s)} H${F(x+30*s)} V${y} Z M${F(x-36*s)},${F(y-46*s)} L${x},${F(y-70*s)} L${F(x+36*s)},${F(y-46*s)} M${F(x-8*s)},${y} v${F(-18*s)} h${F(16*s)} v${F(18*s)} `;
/* خريطة فلسطين سكيتش (وحدة 80×262، الشمال فوق والبحر على الشمال): x,y الركن، s مقياس */
const PAL=[[22,0],[70,0],[78,12],[80,46],[76,72],[74,130],[70,182],[60,262],[2,160],[0,150],[12,100],[20,40]];
const PP=(pts,x,y,s)=>pts.map((p,i)=>(i?'L':'M')+F(x+p[0]*s)+','+F(y+p[1]*s)).join(' ')+' Z ';
const PALO=(x,y,s)=>PP(PAL,x,y,s);
/* مناطق خريطة بيل (تقريبية زي صورة الكتاب): بمبي الشمال والساحل، أصفر ممر يافا–القدس، أخضر الباقي */
const PEEL={pink:[[22,0],[70,0],[78,12],[80,46],[70,52],[34,60],[28,100],[20,120],[8,122],[12,100],[20,40]],yel:[[8,122],[20,120],[44,128],[64,130],[64,142],[44,146],[18,136],[5,138]]};
/* مناطق خريطة الأمم المتحدة: برتقاني الجليل الشرقي والساحل والنقب، أخضر الجليل الغربي والوسط وغزة، والقدس دايرة */
const UNP={org1:[[50,0],[70,0],[78,12],[80,46],[72,58],[56,44],[52,20]],org2:[[22,48],[40,46],[36,70],[30,110],[22,126],[10,124],[16,96],[20,60]],org3:[[36,170],[70,182],[60,262],[30,200],[20,176]],
 grnW:[[22,0],[50,0],[52,20],[56,44],[40,46],[22,48],[20,40]],grnC:[[40,46],[56,44],[72,58],[76,72],[74,130],[70,182],[36,170],[34,150],[30,110],[36,70]],grnG:[[10,124],[22,126],[30,110],[34,150],[36,170],[20,176],[2,160],[0,150]]};
const PINS17={'القدس':[56,138],'عكا':[24,22],'نابلس':[56,84],'النقب':[46,214]};
/* خريطة كاملة: kind 'peel' | 'un' | 'plain'. o أوقات: {base,c1,c2,c3} */
function PALMAP(o,x,y,s,kind,t={}){const b=t.base!=null?t.base:o;P(b,PALO(x,y,s),N,3,.5,'#fff');
 if(kind=='peel'){P(t.c1!=null?t.c1:o+.2,PALO(x,y,s),G,0.1,.2,GRM);P(t.c2!=null?t.c2:o+.3,PP(PEEL.pink,x,y,s),'#C2547F',2,.3,PNKM);P(t.c3!=null?t.c3:o+.4,PP(PEEL.yel,x,y,s),YD,2,.3,YLM)}
 if(kind=='un'){P(t.c1!=null?t.c1:o+.2,PALO(x,y,s),G,0.1,.2,GRM);const oc=t.c2!=null?t.c2:o+.3;['org1','org2','org3'].forEach((k,i)=>P(oc+i*.06,PP(UNP[k],x,y,s),'#C46A12',2,.3,ORM));
  P(t.c3!=null?t.c3:o+.4,CI(+F(x+56*s),+F(y+138*s),+F(8*s)),YD,2.5,.3,YLM)}
 P(b+.05,PALO(x,y,s),N,3,.3)}
function PIN17(o,x,y,s,nm,col=R,sz=15,lab=true){const [px,py]=PINS17[nm];const X=+F(x+px*s),Y=+F(y+py*s);P(o,CI(X,Y,5),col,3,.2,col);if(lab){W(o+.05,X-9,Y+5,nm,sz,N);LASTW.tab=1}}
/* بلفور/هرتزل/ترومان/بن جوريون: بدلة بسيطة من غير رموز + رسم تخيّلي */
function SUIT(o,x,y,h,kind,lab=true){P(o,MAN(x,y,h),N,3,.45);const r=h*.15;
 P(o+.12,`M${F(x-h*.12)},${F(y+h*.3)} L${x},${F(y+h*.42)} L${F(x+h*.12)},${F(y+h*.3)} M${F(x-h*.16)},${F(y+h*.3)} V${F(y+h*.62)} H${F(x+h*.16)} V${F(y+h*.3)}`,N,2.5,.25,kind=='shirt'?'#fff':'#C9D3DC');
 if(kind=='beard')P(o+.2,BEARD(x,y,h),N,2.5,.25,'#8B8B8B');if(kind=='glass')P(o+.2,CI(+F(x-r*.45),+F(y+r*1.05),+F(r*.32))+CI(+F(x+r*.45),+F(y+r*1.05),+F(r*.32))+`M${F(x-r*.13)},${F(y+r*1.05)} h${F(r*.26)}`,N,2,.2);
 if(kind=='hair')P(o+.2,`M${F(x-r*1.1)},${F(y+r*.6)} q${F(-r*.4)},${F(-r*1.2)} ${F(r*.2)},${F(-r*.8)} M${F(x+r*1.1)},${F(y+r*.6)} q${F(r*.4)},${F(-r*1.2)} ${F(-r*.2)},${F(-r*.8)}`,N,3,.2);
 if(lab)W(o+.25,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* حبل بتلات خيوط (أو n) بتتجدل: x1→x2 على y */
function ROPE(o,x1,x2,y,cols,dt=.15,ph0=0,ns=cols.length){cols.forEach((c,i)=>{const ph=(i+ph0)*2*Math.PI/ns,oo=Array.isArray(o)?o[i]:o+i*dt;let d=`M${x1},${F(y+10*Math.sin(ph))} `;for(let k=1;k<=24;k++){const xx=x1+(x2-x1)*k/24;d+=`L${F(xx)},${F(y+10*Math.sin(ph+k*.8))} `}P(oo,d,c,4,.5)})}
/* دايرة صغيرة «قضية شعب» ودايرة كبيرة متشابكة */
const TANG=(x,y,r)=>CI(x,y,r)+`M${F(x-r*.7)},${y} q${F(r*.35)},${F(-r*.8)} ${F(r*.7)},0 t${F(r*.7)},0 M${F(x-r*.5)},${F(y-r*.4)} q${F(r*.5)},${F(r*.9)} ${F(r)},${F(r*.2)} M${F(x-r*.6)},${F(y+r*.4)} q${F(r*.6)},${F(-r*.9)} ${F(r*1.1)},${F(-r*.3)} `;
/* كوفية (قماشة مربعات) */
const KEFP=(x,y,w,h)=>RC(x,y,w,h)+PT(Math.floor(w/16)).map(i=>`M${x+8+i*16},${y} v${h} `).join('')+PT(Math.floor(h/16)).map(i=>`M${x},${y+8+i*16} h${w} `).join('');
/* مفتاح قديم كبير: x,y مركز الحلقة */
const OKEY=(x,y,s=1)=>CI(x,y,+F(16*s))+`M${x},${F(y+16*s)} V${F(y+110*s)} M${x},${F(y+90*s)} h${F(16*s)} M${x},${F(y+102*s)} h${F(12*s)} `;
/* شجرة زيتون */
const OLIVT=(x,y,s=1)=>`M${x},${y} q${F(-6*s)},${F(-40*s)} ${F(4*s)},${F(-70*s)} `+EL(+F(x-16*s),+F(y-80*s),+F(26*s),+F(16*s))+EL(+F(x+22*s),+F(y-84*s),+F(24*s),+F(15*s))+EL(+F(x+2*s),+F(y-102*s),+F(24*s),+F(14*s));
/* مبنى متهدّم */
const RUIN=(x,y,s=1)=>`M${F(x-40*s)},${y} V${F(y-60*s)} l${F(16*s)},${F(10*s)} l${F(10*s)},${F(-14*s)} l${F(14*s)},${F(12*s)} V${F(y-40*s)} l${F(18*s)},${F(6*s)} V${y} Z M${F(x-30*s)},${F(y-40*s)} h${F(12*s)} v${F(12*s)} h${F(-12*s)} Z `;
/* عربية نقل مكشوفة */
const TRUCKP=(x,y,s=1)=>`M${F(x-80*s)},${y} V${F(y-40*s)} H${F(x+30*s)} V${y} Z M${F(x+30*s)},${F(y-30*s)} h${F(26*s)} l${F(12*s)},${F(14*s)} V${y} H${F(x+30*s)} `+CI(+F(x-54*s),y,+F(10*s))+CI(+F(x+46*s),y,+F(10*s));
/* سفينة بمدخنة */
const STEAMS=(x,y,s=1)=>`M${F(x-70*s)},${y} h${F(140*s)} l${F(-16*s)},${F(24*s)} h${F(-108*s)} Z M${F(x-10*s)},${y} v${F(-40*s)} h${F(18*s)} v${F(40*s)} `;
/* قاعة مؤتمر بكراسي ومنصة */
const HALLP=(x,y,w,h)=>RC(x,y,w,h)+PT(3).map(r=>PT(4).map(c=>`M${F(x+w*.18+c*w*.18)},${F(y+h*.55+r*h*.13)} h${F(w*.08)} `).join('')).join('')+RC(+F(x+w*.38),+F(y+h*.18),+F(w*.24),+F(h*.16));
/* ميزان بتلات كفات */
const BAL3=(x,y,w)=>`M${x},${y+80} V${y} M${x-w},${y} H${x+w} `+[-w,0,w].map(dx=>`M${x+dx},${y} l-24,40 h48 Z `).join('');
/* شريط فيلم */
const FILMS=(x,y,w,h,n)=>RC(x,y,w,h)+PT(n-1).map(i=>`M${F(x+w*(i+1)/n)},${y} v${h} `).join('')+PT(Math.floor(w/22)).map(i=>RC(x+6+i*22,y+4,10,7)+RC(x+6+i*22,y+h-11,10,7)).join('');
/* عين صغيرة */
const EYE17=(x,y,s=1)=>EL(x,y,+F(24*s),+F(12*s))+CI(x,y,+F(6*s));
/* ممحاة */
const ERASE=(x,y,s=1)=>`M${x},${y} l${F(30*s)},${F(-30*s)} l${F(22*s)},${F(22*s)} l${F(-30*s)},${F(30*s)} Z `;
/* شخص شايل شنطتين تقال */
const LOADM=(x,y,h)=>MAN(x,y,h)+RC(+F(x-h*.42),+F(y+h*.48),+F(h*.2),+F(h*.24))+RC(+F(x+h*.22),+F(y+h*.48),+F(h*.2),+F(h*.24));
/* علم الكتاب في صورة ص45 (زي ما هو): سارية + أربع ألوان */
function BOOKFLAG(o,x,y,s=1){P(o,`M${x},${y} V${F(y-110*s)}`,N,3,.3);const w=+F(80*s),h=+F(48*s),x0=x,y0=+F(y-110*s);
 P(o+.1,RC(x0,y0,w,+F(h/3)),N,2,.2,'#222');P(o+.15,RC(x0,+F(y0+h/3),w,+F(h/3)),N,2,.2,'#fff');P(o+.2,RC(x0,+F(y0+2*h/3),w,+F(h/3)),N,2,.2,G);P(o+.25,`M${x0},${y0} l${F(30*s)},${F(h/2)} l${F(-30*s)},${F(h/2)} Z`,N,2,.2,R)}
/* عدّاد الوقفات الطويلة: في كل وقفة ≥ 2 ث «؟» وحلقة عدّ */
function PZQ(x=110,y=118){CUR.filter(k=>k.p).forEach((k,i)=>{const v=+k.v;if(v>=2)RQN(i,x,y,Math.round(v))})}

/* ---------- إضافات الدرس ١٨: ورقة الاختبار بأربع خانات (موتيف هادي، حدّه بيتقال)، وخريطة سينا والقناة زي صورة الكتاب ص٥٧، والشخصيات (رسم تخيّلي من غير رموز) ---------- */
Object.assign(YT17,{'ستة وخمسين':'٥٦','سبعة وخمسين':'٥٧','سبعة وستين':'٦٧','تسعة وأربعين':'٤٩','سبعين':'٧٠','اتنين وخمسين':'٥٢'});
Object.assign(NUM17,{'تسعة عشرين أكتوبر':'٢٩ أكتوبر','تلاتين أكتوبر':'٣٠ أكتوبر','خمسة يونيو':'٥ يونيو','اتنين عشرين نوفمبر':'٢٢ نوفمبر','مية اتنين أربعين':'٢٤٢','تلاتة عشرين':'٢٣'});
const SANDC='#E8D7A8',SMK='#9AA0A6';
/* ورقة اختبار: x,y الركن، w,h؛ بترجع مراكز ٤ خانات (٢×٢) ومستطيلاتها */
function SHEET4(o,x,y,w,h,col=N,dt=.08){P(o,RC(x,y,w,h)+`M${x+w-26},${y} v${h}`,col,3,.4,'#fff');const bw=(w-50)/2,bh=(h-30)/2,R4=[];
 PT(4).forEach(i=>{const bx=x+w-36-(i%2+1)*bw+(i%2?-6:0),by=y+10+Math.floor(i/2)*(bh+8);R4.push({x:bx,y:by,w:bw,h:bh,cx:+F(bx+bw/2),cy:+F(by+bh/2)});if(dt!=null)P(o+.1+i*dt,RR(bx,by,bw,bh,8),GR,2,.2)});return R4}
/* تاج مكسور */
const BCROWN=(x,y,s=1)=>CROWN(x,y,s);
const CRACK=(x,y,s=1)=>`M${x},${F(y-60*s)} l${F(-10*s)},${F(18*s)} l${F(14*s)},${F(10*s)} l${F(-12*s)},${F(20*s)} `;
/* مفتاح في إيد */
const KEYH=(x,y,s=1)=>KEY(x,y,s)+HAND(+F(x+26*s),+F(y+22*s),s);
/* نضارة مشروخة */
const CGLAS=(x,y,s=1)=>GLAS(x,y,s)+`M${F(x-20*s)},${F(y-8*s)} l${F(6*s)},${F(7*s)} l${F(-4*s)},${F(6*s)} `;
/* أيقونات الخانات الأربعة: k=0..3 */
function ICON4(o,k,x,y,s=1){if(k==0){P(o,BCROWN(x,+F(y+30*s),.45*s),YD,3,.3,LYL);P(o+.15,CRACK(x,+F(y+30*s),.6*s),R,3,.2)}
 if(k==1)P(o,KEYH(+F(x-20*s),y,1.1*s),YD,3.5,.3);if(k==2)P(o,CGLAS(x,y,1.3*s),N,3,.3);if(k==3)P(o,SCAF(+F(x-30*s),+F(y+30*s),+F(60*s),+F(60*s)),BRN,3,.4)}
/* سكيتش عسكري سادة (من غير رتبة أو رمز) + رسم تخيّلي */
function MILS(o,x,y,h,must=false,lab=true){P(o,MAN(x,y,h),OLV,4,.5);P(o+.15,KAB(x,y,h),OLV,3,.3,LOL);if(must)P(o+.25,MUST(x,y,h),N,3,.2);if(lab)W(o+.3,x,y+h+20,'رسم تخيّلي',14,GR,'middle')}
/* شكاير رمل: n شكارة على y */
const SANDB=(x,y,n,w=34)=>PT(n).map(i=>RR(x+i*w,y-18,w-2,18,8)).join('')+PT(n-1).map(i=>RR(x+i*w+w/2,y-34,w-2,16,7)).join('');
/* طيارة صغيرة من غير علامات */
const JET=(x,y,s=1)=>`M${F(x-34*s)},${y} L${F(x+30*s)},${F(y-3*s)} L${F(x+36*s)},${y} L${F(x+30*s)},${F(y+3*s)} Z M${F(x+4*s)},${F(y-1*s)} l${F(-12*s)},${F(-18*s)} h${F(-6*s)} l${F(6*s)},${F(18*s)} M${F(x+4*s)},${F(y+1*s)} l${F(-12*s)},${F(16*s)} h${F(-6*s)} l${F(6*s)},${F(-16*s)} M${F(x-30*s)},${y} l${F(-4*s)},${F(-10*s)} h${F(6*s)} l${F(6*s)},${F(8*s)} `;
/* تلات صواريخ على قاعدة */
const MISS3=(x,y,s=1)=>PT(3).map(i=>{const bx=x-30*s+i*22*s,by=y-26*s-i*4*s;return `M${F(bx)},${F(by)} l${F(56*s)},${F(-34*s)} l${F(8*s)},${F(2*s)} l${F(-6*s)},${F(8*s)} l${F(-56*s)},${F(34*s)} Z `}).join('')+`M${F(x-40*s)},${y} h${F(100*s)} l${F(-10*s)},${F(-18*s)} h${F(-80*s)} Z `;
/* خريطة سينا والقناة (سكيتش زي ص٥٧): وحدة ٤٠٠×٣٢٠ */
const SINU={sin:[[110,42],[200,60],[285,48],[330,170],[252,318],[100,182],[104,112]],pal:[[285,48],[300,22],[322,-20],[360,-20],[372,100],[352,170],[330,170]],eg:[[0,40],[60,34],[110,42],[104,112],[100,182],[60,320],[0,320]],
 can:[[110,42],[106,80],[104,112],[102,150],[100,182]]};
const SINPIN={'بورسعيد':[110,42],'الإسماعيلية':[104,112],'السويس':[100,182],'شرم الشيخ':[252,318],'بورفؤاد':[118,46],'العقبة':[332,176],'غزة':[294,36],'خليج العقبة':[300,250],'مضيق تيران':[262,300]};
function SINMAP(o,x,y,s,t={}){const pp=k=>PP(SINU[k],x,y,s);P(o,pp('eg'),N,2.5,.4,SANDC);P(t.sin!=null?t.sin:o+.1,pp('sin'),N,3,.5,'#FFF8E6');P(t.pal!=null?t.pal:o+.2,pp('pal'),N,2.5,.4,'#fff');
 P(t.can!=null?t.can:o+.3,SINU.can.map((p,i)=>(i?'L':'M')+F(x+p[0]*s)+','+F(y+p[1]*s)).join(' '),BLU,5,.4)}
const SXY=(x,y,s,nm)=>{const [px,py]=SINPIN[nm];return [+F(x+px*s),+F(y+py*s)]};
function SPIN(o,x,y,s,nm,lx=-8,ly=5,sz=14,col=R){const [X,Y]=SXY(x,y,s,nm);P(o,CI(X,Y,5),col,3,.2,col);W(o+.05,X+lx,Y+ly,nm,sz,N,lx<0?'end':'start');LASTW.tab=1}
/* خريطة ١٩٦٧ سكيتش: سينا + غزة + الضفة + الجولان (وحدة ٤٢٠×٣٢٠) */
const M67={eg:[[0,90],[100,92],[96,200],[60,320],[0,320]],sin:[[100,92],[190,104],[230,96],[262,190],[210,316],[96,200]],gaza:[[230,96],[244,72],[252,78],[238,102]],
 pal:[[244,72],[262,20],[300,-10],[320,-10],[318,60],[300,150],[262,190],[230,96]],wb:[[290,40],[316,34],[316,92],[294,100],[284,70]],gol:[[318,-58],[340,-60],[344,-20],[320,-16]]};
function MAP67(o,x,y,s){const pp=k=>PP(M67[k],x,y,s);P(o,pp('eg'),N,2.5,.4,SANDC);P(o+.1,pp('sin'),N,3,.4,'#fff');P(o+.15,pp('pal'),N,2.5,.4,'#fff');P(o+.2,pp('wb'),N,2,.3,'#fff');P(o+.25,pp('gol'),N,2,.3,'#fff');
 P(o+.3,`M${F(x+100*s)},${F(y+92*s)} L${F(x+96*s)},${F(y+200*s)}`,BLU,4,.3)}
const M67C={sin:[176,190],gaza:[240,88],wb:[300,66],gol:[331,-38]};
/* سهم مقوّس */
const CARW=(x1,y1,x2,y2,bend=40,h=10)=>{x1=+x1;y1=+y1;x2=+x2;y2=+y2;const mx=(x1+x2)/2,my=(y1+y2)/2-bend,a=Math.atan2(y2-my,x2-mx);return `M${x1},${y1} Q${F(mx)},${F(my)} ${x2},${y2} M${x2},${y2} L${F(x2-h*Math.cos(a-.5))},${F(y2-h*Math.sin(a-.5))} M${x2},${y2} L${F(x2-h*Math.cos(a+.5))},${F(y2-h*Math.sin(a+.5))} `};
/* ممر مطار من فوق */
const RWY=(x,y,w,h)=>RC(x,y,w,h)+DASH(x+10,F(y+h/2),x+w-10,6);
/* سفينة حربية رمادي (من غير أعلام) */
const WARS=(x,y,s=1)=>`M${F(x-80*s)},${y} h${F(160*s)} l${F(-20*s)},${F(24*s)} h${F(-124*s)} Z M${F(x-40*s)},${y} v${F(-20*s)} h${F(70*s)} v${F(20*s)} M${F(x-10*s)},${F(y-20*s)} v${F(-36*s)} M${F(x-24*s)},${F(y-44*s)} h${F(28*s)} M${F(x+30*s)},${F(y-10*s)} h${F(30*s)} `;
/* درع صغير */
const SHLD2=(x,y,s=1)=>SHLD(x,y,s);
/* تلات خيوط/أعمدة تتبني: عمود */
const PILLAR=(x,y,h,w=34)=>RC(x-w/2,y-h,w,h)+`M${x-w/2-8},${y-h} h${w+16} M${x-w/2-8},${y} h${w+16} `;
/* ساعة رقمها مكتوب */
function CLKN(o,x,y,r,txt,col=R){P(o,CLK(x,y,r),col,3,.3,'#fff');if(txt)W(o+.1,x,y+r+22,txt,18,col,'middle')}
/* سهم لف ١٨٠ درجة */
const UTURN=(x,y,r)=>`M${x+r},${y+40} V${y} A${r},${r} 0 0,0 ${x-r},${y} V${y+30} M${x-r},${y+30} l-8,-12 M${x-r},${y+30} l8,-12 `;
/* SEG: قطعة من المنطوق من أول كلمة فيها a لحد أول كلمة بعدها فيها b (من غير ما نعيد كتابة النص) */
function SEG(a,b,na=0,nb=0){const t=CUR.filter(k=>!k.p).map(k=>k.w);let i=-1,c=0;const sw=w=>w.startsWith(a);if(na<0){for(let j=t.length-1;j>=0;j--)if(sw(t[j])){i=j;break}}else for(let j=0;j<t.length;j++)if(sw(t[j])){if(c==na){i=j;break}c++}
 if(i<0)throw new Error('SEG a «'+a+'»');let e=-1;c=0;for(let j=i;j<t.length;j++)if(t[j].includes(b)){if(c==nb){e=j;break}c++}if(e<0)throw new Error('SEG b «'+b+'»');return t.slice(i,e+1).join(' ')}

/* ---------- إضافات الدرس ١٩: «خطة المذاكرة الطويلة» (موتيف للتخطيط بس، وحدّه بيتقال)، وسكيتشات هادية زي صور الكتاب (من غير رموز)، والشخصيات «رسم تخيّلي» ---------- */
Object.assign(YT17,{'اتنين وسبعين':'٧٢','أربعة وسبعين':'٧٤','أربعة وخمسين':'٥٤','واحد وسبعين':'٧١','تسعة وسبعين':'٧٩','اتنين وتمانين':'٨٢','تسعة وتمانين':'٨٩'});
Object.assign(NUM17,{'ستة أكتوبر':'٦ أكتوبر','أربعتاشر أكتوبر':'١٤ أكتوبر','ستاشر أكتوبر':'١٦ أكتوبر','ستاشر':'١٦','تلاتة خمسين':'٥٣','خمستاشر':'١٥','تلتمية تمانية تلاتين':'٣٣٨','متين اتنين أربعين':'٢٤٢','تلاتة لأربع':'٣-٤','عشرة':'١٠','ألف تلتمية تلاتة تسعين':'١٣٩٣'});
/* كتابة جزء من المنطوق على يمين الخلية: SYS(y,من،لحد،{sz,w,lh,hl,na,nb}) بيرجع y الجاي */
const SYS=(y,a,b,o={})=>SY(o.x||1040,y,o.sz||21,o.col||N,SEG(a,b,o.na||0,o.nb||0),Object.assign({w:600,lh:31},o));
/* جدول مذاكرة: x,y الركن، w,h، n خانات في صف؛ بيرجع مراكز الخانات */
function PLAN(o,x,y,w,h,n,col=BLU,fill='#F4F9FD',hdr=true){P(o,RR(x,y,w,h,8),col,3,.4,fill);if(hdr)P(o+.1,`M${x},${y+26} h${w}`+PT(6).map(i=>`M${F(x+10+i*(w-20)/6)},${y+8} v10 `).join(''),col,2,.3);
 const cw=(w-16)/n,c=[];PT(n).forEach(i=>{const bx=x+w-8-(i+1)*cw;c.push([+F(bx+cw/2),+F(y+(hdr?26:0)+(h-(hdr?26:0))/2)]);if(i<n-1)P(o+.15+i*.05,`M${F(bx)},${y+(hdr?32:8)} V${y+h-8}`,GHO,2,.2)});return c}
/* أيقونات خانات الخطة: k = 'bal' | 'sheet' | 'clk' | 'star' | 'box' | 'curt' */
function PICON(o,k,x,y,s=1,col=N){if(k=='bal')P(o,BALS(x,+F(y-22*s),s*.8),col,2.5,.3);if(k=='sheet')P(o,RC(+F(x-20*s),+F(y-24*s),+F(40*s),+F(48*s))+`M${F(x-20*s)},${y} h${F(40*s)} M${x},${F(y-24*s)} v${F(48*s)}`,col,2.5,.3,'#fff');
 if(k=='clk')P(o,CLK(x,y,+F(20*s)),col,2.5,.3,'#fff');if(k=='star'){P(o,RC(+F(x-22*s),+F(y-20*s),+F(44*s),+F(40*s))+`M${F(x-22*s)},${F(y-10*s)} h${F(44*s)}`,col,2.5,.3,'#fff');P(o+.1,STAR(x,+F(y+6*s),+F(9*s)),R,2.5,.2,Y)}
 if(k=='box')P(o,BOX3(x,+F(y+18*s),.7*s),col,2.5,.3,'#fff');if(k=='curt')P(o,CURT(+F(x-24*s),+F(y-22*s),+F(48*s),+F(44*s)),R,2.5,.3,LRD)}
/* دبابة سكيتش جانبي من غير علامات: x المنتصف، y تحت */
const TNK=(x,y,s=1)=>RR(+F(x-40*s),+F(y-16*s),+F(80*s),+F(16*s),+F(8*s))+`M${F(x-32*s)},${F(y-16*s)} l${F(8*s)},${F(-12*s)} h${F(48*s)} l${F(8*s)},${F(12*s)} M${F(x-14*s)},${F(y-28*s)} v${F(-10*s)} h${F(26*s)} v${F(10*s)} M${F(x+12*s)},${F(y-33*s)} h${F(36*s)} `+PT(4).map(i=>CI(+F(x-27*s+i*18*s),+F(y-8*s),+F(5*s))).join('');
/* كوبري عايم من الجنب: سطح وتحته عوّامات */
const PONT=(x,y,w)=>`M${x},${y} h${w} M${x},${y+8} h${w} `+PT(Math.max(2,Math.floor(w/44))).map(i=>RR(x+8+i*44,y+8,32,10,5)).join('');
/* ساتر رملي عالي (خط بارليف): x الشمال، y تحت */
const RAMP=(x,y,w,h)=>`M${x},${y} L${F(x+w*.2)},${y-h} L${F(x+w*.55)},${F(y-h*1.08)} L${F(x+w*.8)},${y-h} L${x+w},${y} Z `;
/* سلك شايك: لفّات */
const BWIRE=(x,y,w)=>PT(Math.floor(w/16)).map(i=>CI(x+8+i*16,y,8)).join('')+`M${x},${y} h${w} `;
/* مية: خطوط موج أفقي */
const WATER=(x,y,w,n=3)=>PT(n).map(i=>WAVY(x+i*10,y+i*12,x+w-(n-1-i)*10,4)).join('');
/* العَلَم المصري بتلات خطوط ألوانه (من غير النسر): x العمود، y تحت */
function EFL19(o,x,y,s=1){const h=+F(90*s),fw=+F(66*s),fh=+F(14*s);P(o,`M${x},${y} V${F(y-h)}`,N,3,.3);P(o+.1,RC(x,+F(y-h),fw,fh),R,2,.2,R);P(o+.15,RC(x,+F(y-h+fh),fw,fh),GR,2,.2,'#fff');P(o+.2,RC(x,+F(y-h+2*fh),fw,fh),N,2,.2,'#222')}
/* يافطة اسم: x المنتصف */
function NAMEP(o,x,y,txt,sz=16,col=N,tab=0){const w=Math.round(txt.length*sz*.5+22);P(o,RR(x-w/2,y-sz-2,w,sz+12,5),col,2,.2,'#fff');W(o+.08,x,y+4,txt,sz,col,'middle');if(tab)LASTW.tab=1}
/* برواز دهبي */
const GFR=(o,x,y,w,h)=>P(o,RC(x,y,w,h)+RC(x+6,y+6,w-12,h-12),YD,3,.4,'#FFFBEF');
/* برواز «صورة الكتاب» */
function BFR(o,x,y,w,h,pg){P(o,RC(x,y,w,h),GR,2.5,.4,'#FBFAF5');W(o+.1,x+w-8,y-8,'صورة الكتاب '+pg,14,GR);LASTW.tab=1}
/* باراشوت */
const PARA=(x,y,s=1)=>`M${F(x-34*s)},${y} Q${x},${F(y-46*s)} ${F(x+34*s)},${y} Q${F(x+17*s)},${F(y-8*s)} ${x},${y} Q${F(x-17*s)},${F(y-8*s)} ${F(x-34*s)},${y} Z M${F(x-34*s)},${y} L${x},${F(y+40*s)} L${F(x+34*s)},${y} M${x},${y} V${F(y+40*s)} `+CI(x,+F(y+46*s),+F(6*s));
/* جهاز لاسلكي بإيريال */
const RADIO19=(x,y,s=1)=>RR(+F(x-18*s),+F(y-30*s),+F(36*s),+F(30*s),+F(4*s))+`M${F(x+10*s)},${F(y-30*s)} l${F(10*s)},${F(-28*s)} `+CI(+F(x-6*s),+F(y-15*s),+F(6*s))+`M${F(x+6*s)},${F(y-20*s)} h${F(8*s)} M${F(x+6*s)},${F(y-12*s)} h${F(8*s)} `;
/* برميل */
const BARREL=(x,y,s=1)=>EL(x,+F(y-50*s),+F(22*s),+F(7*s))+`M${F(x-22*s)},${F(y-50*s)} V${y} M${F(x+22*s)},${F(y-50*s)} V${y} M${F(x-22*s)},${y} a${F(22*s)},${F(7*s)} 0 0,0 ${F(44*s)},0 M${F(x-22*s)},${F(y-32*s)} q${F(22*s)},${F(8*s)} ${F(44*s)},0 M${F(x-22*s)},${F(y-16*s)} q${F(22*s)},${F(8*s)} ${F(44*s)},0 `;
/* خرطوم مية بيرش: من x1,y1 لـ x2,y2 */
const HOSE=(x1,y1,x2,y2)=>`M${x1},${y1} C${F((x1+x2)/2)},${y1-30} ${F((x1+x2)/2)},${y2+30} ${x2},${y2} `+PT(3).map(i=>`M${x2},${y2} l${-14-i*4},${-10+i*10} `).join('');
/* كشكول مفتوح */
const KASH=(x,y,w=110,h=74)=>RC(x,y,w,h)+`M${F(x+w/2)},${y} v${h} `+PT(4).map(i=>`M${x+8},${y+16+i*14} h${F(w/2-16)} M${F(x+w/2+8)},${y+16+i*14} h${F(w/2-16)} `).join('');
/* قارب صغير */
const BOAT=(x,y,s=1)=>`M${F(x-24*s)},${F(y-10*s)} h${F(48*s)} l${F(-8*s)},${F(10*s)} h${F(-32*s)} Z `;
/* نقطة ساحل للبحر الأحمر سكيتش (وحدة ١٢٠×٢٦٠): شريط مية مايل */
const RSEA=(x,y,s=1)=>`M${F(x+20*s)},${y} L${F(x+60*s)},${y} L${F(x+120*s)},${F(y+250*s)} L${F(x+96*s)},${F(y+262*s)} Z `;
/* ترابيزة عليها خريطة وقادة مايلين (سكيتش صورة «قيادة حرب أكتوبر») */
function LEADT(o,x,y,w=300){P(o,`M${x},${y} h${w} l-30,40 h${-w+60} Z`,BRN,3,.4,CREAM);P(o+.1,`M${x+40},${y+10} q40,10 80,0 t90,6 M${x+60},${y+26} q50,-8 100,2`,GR,2,.3);
 P(o+.2,PT(5).map(i=>{const mx=x+30+i*(w-40)/4;return CI(mx,y-52,11)+`M${mx},${y-41} q${i%2?6:-6},20 ${i%2?14:-14},38 M${mx-2},${y-30} l${i%2?18:-18},26`}).join(''),N,3,.5)}
/* قادة واقفين حوالين ترابيزة (صورة «اجتماع قيادات حرب أكتوبر») */
function LEADS(o,x,y,w=300){P(o,`M${x},${y} h${w}`,BRN,4,.3);P(o+.1,PT(6).map(i=>MAN(x+20+i*(w-40)/5,y-96,90)).join(''),N,3,.5)}
/* ميكروفونات */
const MICS=(x,y,n=3,s=1)=>PT(n).map(i=>{const mx=x+i*26*s;return `M${F(mx)},${y} l${F(6*s)},${F(-34*s)} `+EL(+F(mx+7*s),+F(y-40*s),+F(5*s),+F(8*s))}).join('');
/* سلم بدرجات: x اليمين، y تحت، n درجات (طالع للشمال) */
const STEPS=(x,y,w,h,n)=>`M${x},${y} `+PT(n).map(i=>`v${-h} h${-w} `).join('')+`v${n*h} Z `;

/* ---------- إضافات الدرس ٢١: «العمارة اللي ساكن فيها» (موتيف للتنظيم بس، حدّه بيتقال)، وسكيتشات هادية زي صور الكتاب (من غير أعلام بأسماء ولا رموز)، والملوك «رسم تخيّلي» من غير تاج ---------- */
Object.assign(YT17,{'أربعتاشر':'١٤','خمستاشر':'١٥','تسعتاشر':'١٩','تمانية وسبعين':'٧٨','سبعة وتمانين':'٨٧'});
Object.assign(NUM17,{'ألف أربعمية':'١٤٠٠','تلاتاشر':'١٣'});
const LBG='#EAF3FB',LGY='#F1F3F4',WINY='#FFF3B0';
/* عمارة: x,y الركن الشمال تحت، w,h، fl أدوار، nc شبابيك في الدور. بترجع {d,win:[[cx,cy]..],stair:[x,y]} */
function BLDD(x,y,w,h,fl=3,nc=2){let d=RC(x,y-h,w,h)+`M${x-8},${y-h} h${w+16} `;const fh=(h-10)/fl,win=[];
 for(let f=0;f<fl;f++){if(f)d+=`M${x},${F(y-h+10+f*fh)} h${w} `;for(let c=0;c<nc;c++){const cx=x+w*(c+.5)/nc,cy=y-h+10+f*fh+fh*.42;d+=RC(+F(cx-w*.11),+F(cy-fh*.22),+F(w*.22),+F(fh*.44));win.push([+F(cx),+F(cy)])}}
 d+=RC(+F(x+w/2-12),y-26,24,26);return {d,win,fh}}
function BLD21(o,x,y,w,h,fl=3,nc=2,col=N,fill='#fff'){const a=BLDD(x,y,w,h,fl,nc);P(o,a.d,col,2.5,.5,fill);return a}
/* شباك منوّر */
const LITW=(o,a,i,col=YD)=>{const [cx,cy]=a.win[i],w=+F(a.fh*.5);P(o,RC(+F(cx-w*.55),+F(cy-a.fh*.22),+F(w*1.1),+F(a.fh*.44)),col,2.5,.2,WINY)};
/* سلم جانبي (درجات) */
const STR21=(x,y,n=5,w=14,h=12)=>`M${x},${y} `+PT(n).map(()=>`h${w} v${-h} `).join('');
/* سقف وأعمدة (منظومة): x,y الركن الشمال فوق، w، h الارتفاع الكلي، n أعمدة */
const ROOFD=(x,y,w)=>`M${x-14},${y+44} L${F(x+w/2)},${y} L${x+w+14},${y+44} Z `;
const COLX=(x,w,n)=>PT(n).map(i=>+F(x+w*(i+.5)/n));
const COLD=(cx,y1,y2,cw=22)=>RC(+F(cx-cw/2),y1,cw,y2-y1)+`M${F(cx-cw/2-5)},${y2} h${cw+10} `;
/* شجرة بجذور: x المنتصف، y خط الأرض */
const TREER=(x,y,s=1)=>`M${x},${y} V${F(y-50*s)} `+EL(x,+F(y-78*s),+F(40*s),+F(32*s))+`M${F(x-60*s)},${y} h${F(120*s)} `;
const ROOTS=(x,y,s=1)=>`M${x},${y} q${F(-10*s)},${F(30*s)} ${F(-46*s)},${F(52*s)} M${x},${y} q${F(-2*s)},${F(34*s)} ${F(-14*s)},${F(62*s)} M${x},${y} q${F(4*s)},${F(34*s)} ${F(16*s)},${F(62*s)} M${x},${y} q${F(10*s)},${F(30*s)} ${F(46*s)},${F(52*s)} `;
/* حمامة بغصن زيتون */
function DOVEO(o,x,y,s=1){P(o,DOVE(x,y,s),N,2.5,.3,'#fff');P(o+.15,`M${F(x+20*s)},${F(y-16*s)} q${F(14*s)},${F(2*s)} ${F(24*s)},${F(10*s)} `+EL(+F(x+30*s),+F(y-12*s),+F(4*s),+F(2.5*s))+EL(+F(x+40*s),+F(y-8*s),+F(4*s),+F(2.5*s)),G,2,.2,LGN)}
/* كرة أرضية بقارات بسيطة */
function GLB(o,x,y,r,col=BLU){P(o,CI(x,y,r),col,2.5,.4,LBG);P(o+.15,BLOB(+F(x-r*.55),+F(y-r*.5),+F(r*.5),+F(r*.45))+BLOB(+F(x+r*.05),+F(y-r*.15),+F(r*.45),+F(r*.6)),G,2,.3,LGN)}
/* زرار دايري سادة على قاعدة */
const BTN=(x,y,s=1)=>RR(+F(x-26*s),+F(y-8*s),+F(52*s),+F(22*s),+F(5*s))+EL(x,+F(y-8*s),+F(18*s),+F(7*s))+`M${F(x-18*s)},${F(y-8*s)} v${F(-8*s)} M${F(x+18*s)},${F(y-8*s)} v${F(-8*s)} `+EL(x,+F(y-16*s),+F(18*s),+F(7*s));
/* صباع نازل على زرار */
const FINGER=(x,y,s=1)=>`M${F(x-6*s)},${F(y-26*s)} v${F(-30*s)} M${F(x+6*s)},${F(y-26*s)} v${F(-30*s)} M${F(x-6*s)},${F(y-26*s)} q${F(6*s)},${F(8*s)} ${F(12*s)},0 `;
/* ورقة بردي ملفوفة الطرفين */
const PAPY=(x,y,w,h)=>`M${x},${y} h${w} v${h} h${-w} Z `+EL(x,+F(y+h/2),6,+F(h/2))+EL(x+w,+F(y+h/2),6,+F(h/2))+PT(3).map(i=>`M${x+14},${y+16+i*14} h${w-28} `).join('');
/* سكيتش ملك (رسم تخيّلي): من غير تاج أو شعار، عباية سادة، يافطة اسم */
function KING21(o,x,y,h,name,col=BRN){P(o,MAN(x,y,h),col,3,.45);P(o+.15,ROBE(x,+F(y+h*.95),h/120),col,2.5,.3,CREAM);if(name)NAMEP(o+.25,x,+F(y-12),name,15,col);W(o+.3,x,+F(y+h+22),'رسم تخيّلي',14,GR,'middle')}
/* ترابيزة مستديرة من فوق + كراسي حواليها */
const RTOP=(x,y,r,n)=>CI(x,y,r)+PT(n).map(i=>{const a=-Math.PI/2+i*2*Math.PI/n;return RR(+F(x+(r+18)*Math.cos(a)-9),+F(y+(r+18)*Math.sin(a)-9),18,18,4)}).join('');
/* مبنى بعمدان (مؤسسة): x المنتصف، y تحت */
const INST21=(x,y,s=1)=>`M${F(x-70*s)},${F(y-90*s)} L${x},${F(y-124*s)} L${F(x+70*s)},${F(y-90*s)} Z M${F(x-66*s)},${F(y-90*s)} h${F(132*s)} `+PT(4).map(i=>RC(+F(x-52*s+i*32*s),+F(y-88*s),+F(12*s),+F(80*s))).join('')+`M${F(x-76*s)},${F(y-6*s)} h${F(152*s)} v${F(6*s)} h${F(-152*s)} Z `;
const CRK2=(x,y,s=1)=>`M${x},${F(y-122*s)} l${F(-8*s)},${F(26*s)} l${F(12*s)},${F(16*s)} l${F(-10*s)},${F(24*s)} l${F(8*s)},${F(20*s)} l${F(-6*s)},${F(30*s)} `;
/* خط زمني بست نقط: يرجع xs */
function TL6(o,x1,x2,y,n=6,col=GR){P(o,`M${x1},${y} H${x2}`,col,3,.4);const xs=PT(n).map(i=>+F(x1+(x2-x1)*(n-1-i)/(n-1)));xs.forEach((x,i)=>{P(o+.1+i*.05,CI(x,y,9),col,2.5,.15,'#fff');W(o+.15+i*.05,x,y+30,'١٢٣٤٥٦'[i],15,GR,'middle');LASTW.tab=1});return xs}
const TLON=(o,x,y,col=R)=>P(o,CI(x,y,9),col,3,.2,col);
/* حيطة طوب بشرخ */
const BWALL=(x,y,w,h)=>BRICKS(x,y,w,h,4);
/* مثلث تحذير */
const WARN=(x,y,s=1)=>`M${x},${F(y-28*s)} L${F(x+26*s)},${F(y+16*s)} H${F(x-26*s)} Z M${x},${F(y-12*s)} v${F(14*s)} M${x},${F(y+8*s)} v${F(2*s)} `;
/* فيروس (دايرة بنقط) */
const VIRUS=(x,y,r)=>CI(x,y,r)+PT(8).map(i=>{const a=i*Math.PI/4;return `M${F(x+r*Math.cos(a))},${F(y+r*Math.sin(a))} L${F(x+r*1.4*Math.cos(a))},${F(y+r*1.4*Math.sin(a))} `}).join('')+CI(+F(x-r*.3),+F(y-r*.2),+F(r*.15))+CI(+F(x+r*.3),+F(y+r*.25),+F(r*.15));
/* شمس وسحابة */
const SUNC=(x,y,s=1)=>CI(+F(x+14*s),+F(y-16*s),+F(12*s))+RAYS(+F(x+14*s),+F(y-16*s),+F(16*s),+F(22*s),8)+CLOUD(+F(x-4*s),+F(y+14*s),.4*s);
/* كيبورد */
const KBD21=(x,y,w=80,h=34)=>RR(x,y,w,h,5)+PT(3).map(r=>PT(6).map(c=>RC(+F(x+6+c*(w-12)/6),y+5+r*9,+F((w-12)/6-3),6)).join('')).join('');
/* دماغ عليه نيشان */
const BRAINT=(x,y,s=1)=>CLOUD(x,y,.45*s)+CI(+F(x-4*s),+F(y-16*s),+F(9*s))+CI(+F(x-4*s),+F(y-16*s),+F(3*s));
/* جردل */
const BUCK=(x,y,s=1)=>`M${F(x-20*s)},${F(y-30*s)} L${F(x-14*s)},${y} H${F(x+14*s)} L${F(x+20*s)},${F(y-30*s)} Z M${F(x-20*s)},${F(y-30*s)} q${F(20*s)},${F(-26*s)} ${F(40*s)},0 `;
/* خط حدود متقطع رأسي */
const VBORD=(x,y1,y2)=>{let d='';for(let y=y1;y<y2;y+=16)d+=`M${x},${y} v9 `;return d};
/* قوس الأوزون فوق كرة: open=1 فيه فتحة */
const OZ=(x,y,r,open=1)=>open?`M${F(x-r)},${y} A${r},${r} 0 0,1 ${F(x-r*.25)},${F(y-r*.97)} M${F(x+r*.25)},${F(y-r*.97)} A${r},${r} 0 0,1 ${F(x+r)},${y} `:`M${F(x-r)},${y} A${r},${r} 0 0,1 ${F(x+r)},${y} `;
/* شوال فلوس */
function MSACK(o,x,y,s=1,lab){P(o,SACK(x,y,s),BRN,3,.3,CREAM);if(lab)W(o+.1,x,+F(y-22*s),lab,+F(16*s),GD,'middle')}
/* إيدين كتير على ورقة واحدة */
function HANDSDOC(o,x,y,w=150){P(o,RC(x,y,w,70)+`M${x+12},${y+22} h${w-24} M${x+12},${y+38} h${w-24} M${x+12},${y+54} h${F((w-24)*.6)}`,N,2.5,.3,'#fff');P(o+.15,PT(4).map(i=>HAND(+F(x+18+i*(w-36)/3),y+82,.9)).join(''),BRN,2.5,.4)}
/* كارت قفلة «الفصل الجاي» */
function NEXT21(o,x,y,w=600){P(o,RR(x,y,w,80,14),G,3,.4,LGN);W(o+.05,x+w-20,y+52,'الفصل الجاي',26,GD);LASTW.tab=1;P(o+.2,ARW(x+120,y+40,x+40,y+40,10),G,4,.3)}
/* ميزان متساوي */
const EQBAL=(x,y,s=1)=>BALS(x,y,s);
/* خريطة أوروبا سكيتش (زي خرايط الكتاب: خط ساحل بسيط) */
const EUROPE=(x,y,s=1)=>`M${x},${y} q${F(30*s)},${F(-40*s)} ${F(70*s)},${F(-30*s)} q${F(20*s)},${F(-30*s)} ${F(60*s)},${F(-20*s)} q${F(30*s)},${F(-20*s)} ${F(60*s)},0 q${F(20*s)},${F(20*s)} ${F(10*s)},${F(50*s)} q${F(-10*s)},${F(30*s)} ${F(-40*s)},${F(40*s)} q${F(-20*s)},${F(20*s)} ${F(-50*s)},${F(10*s)} q${F(-30*s)},${F(10*s)} ${F(-60*s)},${F(-10*s)} q${F(-30*s)},${F(-10*s)} ${F(-50*s)},${F(-40*s)} Z `;

/* ---------- إضافات الدرس ٢٣: «العمارة اللي ساكن فيها» للمرة التالتة (اتحاد سكان العمارة كلها = المنظمة الدولية، ولجنة جيران الدور = المنظمة الإقليمية؛ للتنظيم بس وحدّه بيتقال)، والمنظمات بتترسم مباني ودواير سادة باسمها (من غير شعارات ولا رموز)، والشخص الحقيقي «رسم تخيّلي» ---------- */
Object.assign(YT17,{'تلاتة وستين':'٦٣'});
Object.assign(NUM17,{'أربعة عشرين أكتوبر':'٢٤ أكتوبر','اتنين عشرين مارس':'٢٢ مارس','ألفين اتنين':'٢٠٠٢م','ألفين حداشر':'٢٠١١م','ألفين اتناشر':'٢٠١٢م','سبعة خمسين':'٥٧'});
const UNC='#2C7BC0',LUN='#E3F0FA';
/* مبنى عالي بشبابيك كتير (الأمم المتحدة): x المنتصف، y تحت */
const UNHQD=(x,y,s=1)=>{const w=+F(90*s),h=+F(190*s),x0=+F(x-w/2),y0=+F(y-h);let d=RC(x0,y0,w,h)+`M${F(x0-14*s)},${y} h${F(w+28*s)} `;
 for(let r=0;r<8;r++)for(let c=0;c<4;c++)d+=RC(+F(x0+8*s+c*20*s),+F(y0+10*s+r*20*s),+F(12*s),+F(12*s));return d};
function UNHQ(o,x,y,s=1,col=UNC){P(o,UNHQD(x,y,s),col,2.5,.5,LUN)}
/* عصبة الأمم من الدرس ٢١: مبنى بعمدان مشروخ */
function LEAG(o,x,y,s=1){P(o,INST21(x,y,s),N,2.5,.4,'#fff');P(o+.15,CRK2(x,y,s),R,3,.3)}
/* ورقة قرار: stamped = بختم أحمر */
function DEC(o,x,y,s=1,stamped=false){P(o,RC(x,y,+F(60*s),+F(76*s))+PT(4).map(i=>`M${F(x+10*s)},${F(y+16*s+i*12*s)} h${F(40*s)} `).join(''),N,2.5,.3,'#fff');if(stamped)P(o+.15,CI(+F(x+40*s),+F(y+60*s),+F(11*s)),R,3,.2,LRD)}
/* الإيد المتقطعة (اتحاد سكان مالوش إيد) والإيد الكاملة (ليه إيد) */
function HANDD(o,x,y,s=1,ox=true){P(o,HAND(x,y,1.4*s),GR,3,.3);P(o+.1,DASH(+F(x-60*s),+F(y-10*s),+F(x+60*s),5),GR,2,.2);if(ox)P(o+.2,XX(x,+F(y-10*s),1.6*s),R,4,.3)}
function HANDK(o,x,y,s=1){P(o,HAND(x,y,1.9*s),N,4,.35);P(o+.12,`M${F(x-62*s)},${F(y+16*s)} H${F(x+62*s)}`,N,6,.25)}
/* منظار */
const BINO=(x,y,s=1)=>CI(+F(x-14*s),y,+F(11*s))+CI(+F(x+14*s),y,+F(11*s))+`M${F(x-6*s)},${F(y-8*s)} h${F(12*s)} M${F(x-14*s)},${F(y-11*s)} v${F(-12*s)} h${F(8*s)} v${F(10*s)} M${F(x+14*s)},${F(y-11*s)} v${F(-12*s)} h${F(-8*s)} v${F(10*s)} `;
/* خط فاصل بين مجموعتين */
const SEP2=(x,y,s=1)=>MAN(+F(x-34*s),+F(y-30*s),+F(30*s))+MAN(+F(x-20*s),+F(y-26*s),+F(26*s))+MAN(+F(x+34*s),+F(y-30*s),+F(30*s))+MAN(+F(x+20*s),+F(y-26*s),+F(26*s))+`M${x},${F(y-36*s)} V${F(y+4*s)} `;
/* درع جوّاه أسرة */
const FAMSH=(x,y,s=1)=>SHLD(x,+F(y+8*s),.42*s)+MAN(+F(x-8*s),+F(y-28*s),+F(26*s))+MAN(+F(x+8*s),+F(y-24*s),+F(20*s));
/* صندوق مساعدات عليه زائد */
const AIDB=(x,y,s=1)=>BOX3(x,y,.7*s)+PLUS(+F(x),+F(y-14*s),+F(8*s));
/* دايرة سادة مكتوب جوّاها اسم المنظمة (كلام منطوق): ws = [[كلمة التوقيت، نص]] سطرين بالكتير */
function ORGC(o,x,y,r,lines,col=UNC,fill=LUN){P(o,CI(x,y,r),col,3,.35,fill);const n=lines.length;lines.forEach(([t,txt],i)=>W(t,x,+F(y+6+(i-(n-1)/2)*20),txt,15,N,'middle'))}
/* علم الأمم المتحدة زي الكتاب: مستطيل أزرق، دايرة بيضا فيها خطوط (دواير)، وغصنين */
function UNFL(o1,o2,o3,x,y,w=150){const h=+F(w*.66),cx=+F(x+w/2),cy=+F(y+h/2),r=+F(h*.26);P(o1,RC(x,y,w,h),UNC,3,.35,'#4B92DB');
 P(o2,CI(cx,cy,r)+CI(cx,cy,+F(r*.66))+CI(cx,cy,+F(r*.33))+`M${cx},${F(cy-r)} V${F(cy+r)} M${F(cx-r)},${cy} H${F(cx+r)} `,'#fff',2.5,.3);
 P(o3,`M${F(cx-r*1.2)},${F(cy+r*1.1)} Q${F(cx-r*1.6)},${cy} ${F(cx-r*.7)},${F(cy-r*1.2)} M${F(cx+r*1.2)},${F(cy+r*1.1)} Q${F(cx+r*1.6)},${cy} ${F(cx+r*.7)},${F(cy-r*1.2)} `+PT(3).map(i=>EL(+F(cx-r*1.35+i*r*.15),+F(cy+r*.5-i*r*.6),4,7)+EL(+F(cx+r*1.35-i*r*.15),+F(cy+r*.5-i*r*.6),4,7)).join(''),'#fff',2.5,.35)}
/* قطعتين بازل بيتركبوا: x اليمين للقطعة اليمين */
const PZR=(x,y,w=70,h=50)=>`M${x},${y} h${-w} v${F(h*.3)} a${F(h*.16)},${F(h*.16)} 0 1,0 0,${F(h*.4)} v${F(h*.3)} h${w} Z `;
const PZL=(x,y,w=70,h=50)=>`M${x},${y} h${-w} v${h} h${w} v${F(-h*.3)} a${F(h*.16)},${F(h*.16)} 0 1,1 0,${F(-h*.4)} Z `;
function PUZ2(o1,o2,x,y,w=80,h=56,labs){P(o1,PZR(x,y,w,h),BLU,3,.3,LBG);P(o2,PZL(+F(x-w-2),y,w,h),G,3,.3,LGN);if(labs){W(o1+.1,+F(x-w/2),+F(y+h/2+6),labs[0],14,BLU,'middle');W(o2+.1,+F(x-w*1.5-2),+F(y+h/2+6),labs[1],14,G,'middle')}}
/* دولاب ملفات رمادي */
const CABN=(x,y,w=70,h=100)=>RC(x,y,w,h)+PT(3).map(i=>RC(x+8,+F(y+8+i*h/3),w-16,+F(h/3-14))+`M${F(x+w/2-8)},${F(y+h/6+i*h/3)} h16 `).join('');
/* عمارة ٢٣: بترجع {d,win,fh} + مكان المدخل */
function BLD23(o,x,y,w,h){return BLD21(o,x,y,w,h,3,2,N,'#fff')}
/* لوحة في مدخل العمارة */
function BSIGN(o,x,y,w,txt,sz=14,tw){P(o,RR(x,y,w,sz+14,4),BLU,2.5,.25,LBG);if(txt)W(tw!=null?tw:o+.1,+F(x+w/2),y+sz+6,txt,sz,BLU,'middle')}
/* خط بيحاوط دور واحد (لجنة الدور): f رقم الدور من فوق (٠..) */
function FLOORR(o,A,x,y,w,h,f,col=G){const fh=(h-10)/3,yt=y-h+10+f*fh;P(o,RR(x-12,+F(yt-4),w+24,+F(fh+8),8),col,3.5,.35)}
/* ميزان مايل */
const BALT=(x,y,s=1)=>`M${x},${y} V${F(y+50*s)} M${F(x-18*s)},${F(y+50*s)} h${F(36*s)} M${F(x-34*s)},${F(y-6*s)} L${F(x+34*s)},${F(y+12*s)} M${F(x-34*s)},${F(y-6*s)} l${F(-12*s)},${F(22*s)} h${F(24*s)} Z M${F(x+34*s)},${F(y+12*s)} l${F(-12*s)},${F(22*s)} h${F(24*s)} Z `;
/* فقاعتين كلام */
const TALK2=(x,y,s=1)=>RR(+F(x-40*s),+F(y-26*s),+F(40*s),+F(24*s),+F(8*s))+`M${F(x-30*s)},${F(y-2*s)} l${F(-4*s)},${F(10*s)} l${F(10*s)},${F(-10*s)} `+RR(+F(x+4*s),+F(y-14*s),+F(40*s),+F(24*s),+F(8*s))+`M${F(x+34*s)},${F(y+10*s)} l${F(4*s)},${F(10*s)} l${F(-10*s)},${F(-10*s)} `;
/* تلات أسهم في اتجاهات مختلفة */
const ARR3=(x,y,s=1)=>ARW(x,y,+F(x-40*s),+F(y-26*s),8)+ARW(x,y,+F(x+42*s),+F(y-20*s),8)+ARW(x,y,x,+F(y+40*s),8);
/* راجل ببدلة سادة ورا ميكروفون (رسم تخيّلي، من غير علم ولا شعار) */
function PRES23(o,x,y,h){SUIT(o,x,y,h,'plain',false);P(o+.2,MIC(+F(x-h*.42),+F(y+h*.62),.6),N,2.5,.3,LGY);W(o+.3,x,+F(y+h+22),'رسم تخيّلي',14,GR,'middle')}
/* بذرة صغيرة (نواة) */
const SEED=(x,y,s=1)=>EL(x,y,+F(12*s),+F(8*s))+`M${x},${F(y-8*s)} q${F(4*s)},${F(-12*s)} ${F(12*s)},${F(-16*s)} `;
/* إيد بتوقف سهم */
const STOPA=(x,y,s=1)=>ARW(+F(x+60*s),y,+F(x+16*s),y,9)+`M${F(x+6*s)},${F(y-24*s)} v${F(48*s)} `+HAND(+F(x-4*s),+F(y+18*s),.9*s);
/* شخص في النص بين اتنين (الوساطة) */
const MEDI=(x,y,s=1)=>MAN(+F(x-44*s),+F(y-36*s),+F(36*s))+MAN(+F(x+44*s),+F(y-36*s),+F(36*s))+MAN(x,+F(y-46*s),+F(46*s))+`M${F(x-28*s)},${F(y-14*s)} h${F(16*s)} M${F(x+12*s)},${F(y-14*s)} h${F(16*s)} `;
/* تلات أشخاص ماسكين حبل واحد */
const ROPE3=(x,y,s=1)=>PT(3).map(i=>MAN(+F(x-50*s+i*50*s),+F(y-60*s),+F(60*s))).join('')+`M${F(x-80*s)},${F(y-32*s)} H${F(x+80*s)} `;
/* كارت صغير باسم منظمة (للكويز) */
function KCARD(o,x,y,w,txt,sz=14,col=N){P(o,RR(x-w/2,y-sz-8,w,sz+18,6),col,2.5,.25,'#fff');W(o+.05,x,y+2,txt,sz,col,'middle')}

/* ---------- إضافات الدرس ٢٢: «أدوات السكان» (تكملة موتيف العمارة للوسائل الأربعة بس، وحدّه بيتقال)، وسكيتشات هادية زي صور الكتاب (من غير رموز زيادة)، والرئيس «رسم تخيّلي» ببدلة سادة ---------- */
Object.assign(YT17,{'اتنين وستين':'٦٢','تمانية وتمانين':'٨٨','أربعة وستين':'٦٤'});
Object.assign(NUM17,{'ألفين تلاتة':'٢٠٠٣','ألفين ستة':'٢٠٠٦','ألفين خمسة عشرين':'٢٠٢٥','ألفين أربعة عشرين':'٢٠٢٤','تسعتاشر يوليو':'١٩ يوليو'});
SINPIN['طابا']=[326,166];
/* شنطة عِدّة بأربع خانات: x,y الركن الشمال فوق؛ بترجع مراكز الخانات من اليمين للشمال */
function TBAG(o,x,y,w,h,col=BRN){P(o,RR(x,y,w,h,12)+`M${F(x+w*.36)},${y} v-12 q0,-12 12,-12 h${F(w*.28-24)} q12,0 12,12 v12`,col,3,.4,CREAM);
 const cw=(w-20)/4,c=[];PT(4).forEach(i=>{const bx=x+w-10-(i+1)*cw;c.push([+F(bx+cw/2),+F(y+h/2)]);P(o+.1+i*.05,RR(+F(bx+4),y+10,+F(cw-8),h-20,8),GHO,2,.2,'#fff')});c.cw=cw;c.h=h;return c}
/* خانة بتنوّر */
const SLOTON=(o,c,i,col=YD)=>P(o,RR(+F(c[i][0]-c.cw/2+4),+F(c[i][1]-c.h/2+10),+F(c.cw-8),c.h-20,8),col,3,.3,WINY);
const UNHELM=(x,y,s=1)=>`M${F(x-24*s)},${F(y+8*s)} a${F(24*s)},${F(22*s)} 0 0,1 ${F(48*s)},0 Z M${F(x-30*s)},${F(y+8*s)} h${F(60*s)} `;
const MSL=(x,y,s=1)=>`M${x},${F(y-34*s)} q${F(9*s)},${F(10*s)} ${F(9*s)},${F(22*s)} v${F(30*s)} h${F(-18*s)} v${F(-30*s)} q0,${F(-12*s)} ${F(9*s)},${F(-22*s)} Z M${F(x-9*s)},${F(y+8*s)} l${F(-8*s)},${F(12*s)} h${F(8*s)} M${F(x+9*s)},${F(y+8*s)} l${F(8*s)},${F(12*s)} h${F(-8*s)} `;
/* أيقونة وسيلة: talk | bal | helm | ball | nuke */
function M4(o,k,x,y,s=1){if(k=='talk')P(o,TALK2(x,y,s),BLU,2.5,.3,LBG);if(k=='bal')P(o,BALS(x,+F(y-24*s),.9*s),N,2.5,.3);
 if(k=='helm')P(o,UNHELM(x,y,s),BLU,2.5,.3,'#8EC3EA');if(k=='ball')P(o,BALL(x,y,+F(18*s)),N,2.5,.3,'#fff');
 if(k=='nuke'){P(o,MSL(x,y,s),GR,2.5,.3,LGY);P(o+.1,XX(x,y,1.3*s),R,4,.2)}}
/* الإيد المرفوعة */
const UPHAND=(x,y,s=1)=>`M${x},${y} V${F(y-30*s)} `+HAND(x,+F(y-40*s),s);
/* التلات عمدان: الشجرة بجذورها، والميزان، والإيد المرفوعة؛ ts أوقات؛ x اليمين */
function PILL3(ts,x,y,s=1,lab){const xs=[x,+F(x-100*s),+F(x-200*s)];
 P(ts[0],TREER(xs[0],y,.5*s),G,2.5,.3,LGN);P(ts[0]+.08,ROOTS(xs[0],y,.5*s),BRN,2.5,.3);
 P(ts[1],BALS(xs[1],+F(y-60*s),1.1*s),N,2.5,.3);P(ts[2],UPHAND(xs[2],y,1.4*s),BRN,3,.3);
 if(lab)lab.forEach((l,i)=>{W(ts[i]+.1,xs[i],+F(y+(i?20:44)*s+16),l,15,GR,'middle')});return xs}
/* ورقة رقيقة مشروخة (هدنة هشة) */
function TORNP(o,x,y,w=90,h=60,oc){P(o,RC(x,y,w,h)+`M${x+10},${y+16} h${w-20} M${x+10},${y+30} h${w-20}`,GR,2,.3,'#fff');P(oc==null?o+.15:oc,CRK(+F(x+w/2),y,y+h),R,3,.25)}
/* جزيرة كوبا وقبرص سكيتش */
const CUBA=(x,y,s=1)=>`M${x},${y} q${F(40*s)},${F(-20*s)} ${F(92*s)},${F(-12*s)} q${F(44*s)},${F(6*s)} ${F(74*s)},${F(26*s)} q${F(-34*s)},${F(6*s)} ${F(-64*s)},${F(-4*s)} q${F(-52*s)},${F(-4*s)} ${F(-102*s)},${F(-10*s)} Z `;
const CYP=(x,y,s=1)=>`M${x},${y} q${F(14*s)},${F(-30*s)} ${F(70*s)},${F(-30*s)} l${F(70*s)},${F(-40*s)} l${F(-34*s)},${F(50*s)} q${F(24*s)},${F(24*s)} ${F(-8*s)},${F(42*s)} q${F(-70*s)},${F(20*s)} ${F(-98*s)},${F(-22*s)} Z `;
/* ترابيزة تنس طاولة ومضرب */
const TTT=(x,y,w)=>`M${x},${y} h${w} l-24,34 h${-(w-48)} Z M${F(x+w/2)},${y-10} v44 M${x+30},${y+34} v36 M${x+w-30},${y+34} v36 `;
const PADL=(x,y,s=1)=>CI(x,y,+F(12*s))+`M${x},${F(y+12*s)} v${F(14*s)} `;
/* مكعب تلج */
const ICE=(x,y,s=1)=>RC(+F(x-26*s),+F(y-20*s),+F(44*s),+F(44*s))+`M${F(x-26*s)},${F(y-20*s)} l${F(12*s)},${F(-12*s)} h${F(44*s)} l${F(-12*s)},${F(12*s)} M${F(x+30*s)},${F(y-32*s)} v${F(44*s)} l${F(-12*s)},${F(12*s)} `;
/* مدرعة بيضا سكيتش (من غير سلاح): x المنتصف، y الأرض */
const APC=(x,y,s=1)=>`M${F(x-64*s)},${F(y-22*s)} h${F(128*s)} l${F(-18*s)},${F(-30*s)} h${F(-88*s)} Z `+RR(+F(x-60*s),+F(y-22*s),+F(120*s),+F(22*s),+F(11*s))+PT(5).map(i=>CI(+F(x-44*s+i*22*s),+F(y-11*s),+F(6*s))).join('')+RC(+F(x-12*s),+F(y-62*s),+F(30*s),+F(10*s));
/* حيطة خرسانة بألواح وفوقها سلك */
const CWALL=(x,y,w,h)=>RC(x,y,w,h)+PT(Math.floor(w/26)).map(i=>`M${x+26*(i+1)},${y} v${h} `).join('');
/* جبال */
const MNT=(x,y,w,n=4)=>`M${x},${y} `+PT(n).map(i=>`l${F(w/n/2)},${-30-(i%2)*16} l${F(w/n/2)},${30+(i%2)*16} `).join('');
/* مبنى جنيف وكراسي الهيئة: x المنتصف، y تحت */
function GENEVA(o,x,y,s=1){P(o,INST21(x,y,s),N,2.5,.4,'#fff');P(o+.15,RC(+F(x-50*s),+F(y-40*s),+F(100*s),+F(10*s)),BRN,2.5,.2,CREAM)}
const CHAIRS=(x,y,n=5,dx=22)=>PT(n).map(i=>RR(x+i*dx,y,16,16,3)).join('');
/* دايرة قوة كبيرة بأحلافها */
const POWC=(x,y,r)=>CI(x,y,r);
const ALLY=(x,y,r)=>PT(5).map(i=>{const a=-Math.PI/2+i*2*Math.PI/5;return CI(+F(x+(r+16)*Math.cos(a)),+F(y+(r+16)*Math.sin(a)),9)}).join('');
/* بيوت صغيرة بتزيد */
const HOUSES=(x,y,n=3)=>PT(n).map(i=>HOUSE(x+i*22,y,1.1)).join('');
/* طريق ببوابة مقفولة */
const ROADG=(x,y,w)=>`M${x},${y} h${w} M${x},${y+20} h${w} M${F(x+w/2)},${y-24} v44 M${F(x+w/2-18)},${y-24} h36 `;
/* كارت صغير مرجع (رقم كارت) */
const MINIC=(o,x,y,n,w=110,h=70)=>{P(o,RC(x,y,w,h),G,2.5,.25,'#fff');BADGE2(o+.05,x+w-4,y+4,n,G)};

/* ---------- إضافات الدرس ٢٤: «العمارة اللي ساكن فيها» للمرة الرابعة والأخيرة (خطوات تصليح الشرخ = المراحل التلاتة، والشقة اللي على البسطة = موقع مصر)؛ للترتيب بس وحدّه بيتقال، والموتيف مش بيتحط جنب حفظ السلام والقضية الفلسطينية ودول الجوار وصورة المؤتمر ---------- */
Object.assign(YT17,{'ستين':'٦٠'});
Object.assign(NUM17,{'تلاتين ألف':'٣٠ ألف'});
/* عمارة ٢٤ بأربع أدوار: x,y الركن الشمال تحت؛ بترجع A من BLD21 + مكان السلم الجانبي (يمين العمارة) */
function BLD24(o,x,y,w,h,fl=4,col=N,fill='#fff'){const A=BLD21(o,x,y,w,h,fl,2,col,fill);A.x=x;A.y=y;A.w=w;A.h=h;A.fl=fl;return A}
/* سلم جانبي زيجزاج: x الحافة الشمال، من y1 (تحت) لـ y2 (فوق) */
const STZ=(x,y1,y2,w=40,n=6)=>{const dh=(y1-y2)/n;let d=`M${x},${y1} `;for(let i=0;i<n;i++)d+=`l${i%2?-w:w},${F(-dh)} `;return d};
/* شقة صغيرة (بسطة): مستطيل بباب وشباك */
const APTB=(x,y,w=56,h=42)=>RR(x,y,w,h,5)+RC(+F(x+w*.62),+F(y+h*.35),+F(w*.22),+F(h*.65))+RC(+F(x+w*.14),+F(y+h*.25),+F(w*.3),+F(h*.3));
/* علامة «حد» */
function LIMIT(o,x,y,txt){P(o,RR(x-38,y-26,76,40,8),R,3.5,.3,LRD);W(o+.08,x,y+4,txt,20,R,'middle')}
/* خوذة زرقا سادة */
const HELMB=(o,x,y,s=1)=>P(o,UNHELM(x,y,s),BLU,2.5,.3,'#8EC3EA');
/* إيدين بتفصل بين سهمين (حفظ السلام) */
const SEPH=(x,y,s=1)=>ARW(+F(x+60*s),y,+F(x+18*s),y,9)+ARW(+F(x-60*s),y,+F(x-18*s),y,9)+`M${x},${F(y-22*s)} V${F(y+22*s)} `;
/* أيقونة مرحلة: k=0 حفظ، 1 بناء، 2 استدامة */
function STG(o,k,x,y,s=1){if(k==0){P(o,SEPH(x,y,s),R,3,.3);P(o+.08,HAND(x,+F(y+30*s),.8*s),BRN,2.5,.2)}
 if(k==1){P(o,BRICKS(+F(x-44*s),+F(y-6*s),+F(40*s),+F(30*s),3),BRN,2,.3,PAP);P(o+.08,INST21(+F(x+26*s),+F(y+24*s),.3*s),N,2,.3,'#fff')}
 if(k==2){P(o,SPROUT(+F(x-20*s),+F(y+22*s),.9*s),G,2.5,.3,LGN);P(o+.08,BALS(+F(x+24*s),+F(y-18*s),.7*s),N,2.5,.3)}}
/* تلات درجات سلم طالعة للشمال: X الحافة اليمين، Y الأرض؛ بترجع مراكز أسطح الدرجات */
function STEP3(ts,X,Y,sw=150,sh=70,labs,lt){const c=[];PT(3).forEach(i=>{const x0=X-(i+1)*sw,yt=Y-(i+1)*sh;P(ts[i],RC(x0,yt,sw,(i+1)*sh),N,3,.35,['#FDECEA','#FFF4D6','#E3F3E8'][i]);
  W(ts[i]+.05,x0+sw-14,yt+26,'١٢٣'[i],20,[R,YD,G][i],'end');LASTW.tab=1;c.push([x0+sw/2,yt]);if(labs)W(lt?lt[i]:ts[i]+.1,x0+sw/2,yt+(i+1)*sh-12,labs[i],16,[R,YD,G][i],'middle')});return c}
/* علامة «قف» على سهم راجع */
const STOPR=(o,x,y,s=1)=>{P(o,UTURN(x,y,+F(22*s)),GR,3,.3);P(o+.1,PT(8).map(i=>{const a=Math.PI/8+i*Math.PI/4;return (i?'L':'M')+F(x+18*s*Math.cos(a))+','+F(y-10+18*s*Math.sin(a))}).join(' ')+' Z',R,3,.2,R)};
/* شريط تحذير */
const TAPEW=(x,y,w)=>RC(x,y,w,14)+PT(Math.floor(w/18)).map(i=>`M${x+i*18+4},${y+14} l10,-14 `).join('');
/* خريطة سكيتش: أمريكا اللاتينية (نقط تقريبية زي خرايط الكتاب) */
const SAMP=[[-80,9],[-77,-2],[-81,-6],[-71,-18],[-74,-40],[-68,-55],[-64,-42],[-57,-37],[-48,-26],[-39,-14],[-35,-6],[-50,0],[-60,8],[-72,12]];
/* خريطة عالم سادة: بترجع مراكز */
function WMAP(o,x,y,s,col=GR){const C=CONT(x,y,s);P(o,C.af+C.eu+C.as,col,2,.5,'#F4F1E8');P(o+.15,GPATH(SAMP,x,y,s),col,2,.4,'#F4F1E8');
 return {af:GXY(20,5,x,y,s),as:GXY(70,40,x,y,s),eu:GXY(15,50,x,y,s),la:GXY(-60,-12,x,y,s),eg:GXY(30,27,x,y,s),cg:GXY(23,-2,x,y,s)}}
const DOTW=(o,p,txt,col=R,sz=14,dy=-14)=>{P(o,CI(p[0],p[1],7),col,3,.2,col);if(txt)W(o+.05,p[0],p[1]+dy,txt,sz,col,'middle')};
/* منصة كلام بميكروفونات */
const PODM=(x,y,s=1)=>`M${F(x-24*s)},${y} l${F(4*s)},${F(-56*s)} h${F(40*s)} l${F(4*s)},${F(56*s)} Z M${F(x-28*s)},${F(y-56*s)} h${F(56*s)} M${F(x-8*s)},${F(y-56*s)} l${F(-6*s)},${F(-18*s)} M${F(x+8*s)},${F(y-56*s)} l${F(6*s)},${F(-18*s)} `;
/* راجل ببدلة صغير من غير ملامح */
const SUITM=(x,y,h)=>MAN(x,y,h)+`M${F(x-h*.12)},${F(y+h*.32)} l${F(h*.12)},${F(h*.12)} l${F(h*.12)},${F(-h*.12)} `;
/* علم مستطيل سادة على سارية */
const FLGP=(x,y,s=1)=>`M${x},${y} V${F(y-70*s)} `+RC(x,+F(y-70*s),+F(26*s),+F(18*s));
/* تلات دواير متشابكة: بترجع المراكز */
function VEN3(ts,x,y,r,labs,cols=[BLU,R,G],sz=13){const c=[[x,+F(y-r*.55)],[+F(x-r*.62),+F(y+r*.45)],[+F(x+r*.62),+F(y+r*.45)]];
 c.forEach(([cx,cy],i)=>{P(ts[i],CI(cx,cy,r),cols[i],3,.3);if(labs)(Array.isArray(labs[i])?labs[i]:[labs[i]]).forEach((l,j,a)=>W(ts[i]+.08,+F(cx+(i==0?0:i==1?-r*.35:r*.35)),+F(cy+(i==0?-r*.25:r*.35)+(j-(a.length-1)/2)*16),l,sz,cols[i],'middle'))});return c}
/* أربع أيقونات الرؤية الشاملة: helm, talk, hands, bal */
function VIS4(ts,x,y,dx=74,s=1){P(ts[0],UNHELM(x,y,.9*s),BLU,2.5,.3,'#8EC3EA');P(ts[1],TALK2(x-dx,y+2,.7*s),BLU,2.5,.3,LBG);P(ts[2],HSHK(x-2*dx,y,.5*s),BRN,2.5,.3,SKIN);P(ts[3],BALS(x-3*dx,+F(y-22*s),.8*s),N,2.5,.3)}
/* سكيتش العلم بتلات خطوط زي الدرس ٢٢ (EFL19) */
/* برج عالي رفيع */
const TWR=(x,y,s=1)=>`M${F(x-6*s)},${y} L${F(x-3*s)},${F(y-90*s)} h${F(6*s)} L${F(x+6*s)},${y} M${F(x-9*s)},${F(y-90*s)} h${F(18*s)} v${F(-10*s)} h${F(-18*s)} Z M${x},${F(y-100*s)} v${F(-14*s)} `;
/* خط مباني */
const SKYL=(x,y,w)=>{let d=`M${x},${y} `;let cx=x;const hs=[20,34,16,40,24,30,18,36,22];let i=0;while(cx<x+w-10){const bw=22,h=hs[i++%hs.length];d+=`V${y-h} h${bw} V${y} `;cx+=bw}return d};
