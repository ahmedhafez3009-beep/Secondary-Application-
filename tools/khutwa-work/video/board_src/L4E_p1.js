/* ============ L4E_p1 (نسخة L4D_p1 ← L3D_p1): محرك «قالب ركن الامتحان» (نسخة L2D_p1 ← L6D_p1: السؤال ← طريقة الحل ← الإجابة؛ كل كلمة بتتكتب لحظة نطقها) — أيقونات الكروت بقت كروت الدرس ٣؛ والإجابة من غير «» بتبدأ بعد «الإجابة:»، وحدود qr تقبل [كلمة، رقم التكرار] ============ */
let CIX=1;const NX=()=>{const r=Math.floor(CIX/3),k=CIX%3,c=r%2?2-k:k;CIX++;go(c,r)};
const SP=S;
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

/* ---- أيقونات الكروت (مركز x,y؛ تقريبًا ٦٠×٦٠): كارت صغير + بادج رقمه + رسمته ---- */
const AD=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
/* أيقونات كروت الدرس ٤ (L4-N): نفس موتيفات الكروت في L4A–L4C مصغّرة (المفتاح، الختم، البيت، الدومينو، الكوبري…) */
const HB4=(x,y,w,h)=>{const q=HB(x,y,w,h);return q.roof+q.cols.join('')+q.base};
const HS=(x,y)=>`M${x-28},${y-6} L${x},${y-28} L${x+28},${y-6} Z M${x-20},${y-6} v26 M${x-7},${y-6} v26 M${x+7},${y-6} v26 M${x+20},${y-6} v26 M${x-28},${y+20} h56`;
const CICON={
 3:(x,y)=>[[MAN(x+12,y-26,46),N],[TARB(x+12,y-22,.5),R,'#E58A7F'],[MAN(x-14,y-10,30)+MAN(x-28,y-8,28),G]],
 4:(x,y)=>[[TOWER(x,y+26,.82),BRN,PAP]],
 8:(x,y)=>[[HS(x,y),BRN,PAP],[NOTE(x-30,y-2,20,16),R,'#fff'],[`M${x+16},${y-2} q5,10 0,20 M${x+24},${y-2} q-5,10 0,20`,BLU]],
 9:(x,y)=>[[SEAL(x+10,y-6,17),R,LRD],[KEY(x-30,y+18,.45),YD],[GRAB(x+20,y+18,.6),R,LRD]],
 10:(x,y)=>[[ARW(x+28,y+4,x-30,y+4,7),N],[CI(x+18,y+4,4)+CI(x+2,y+4,4)+CI(x-14,y+4,4),N,'#fff'],[SEAL(x-22,y-14,8),R,LRD],[MIRR(x+18,y-16,.22),BLU,'#eef6fb']],
 11:(x,y)=>[[`M${x},${y+24} V${y-18} M${x-26},${y-14} h52 M${x-14},${y+24} h28`,N],[`M${x-26},${y-14} l-8,18 h16 Z M${x+26},${y-14} l-8,18 h16 Z`,N,'#fff'],[TOWER(x-26,y,.25),BRN,PAP],[SEAL(x+26,y-2,6),R,LRD]],
 15:(x,y)=>[[LOCK(x,y-6,1.5),N,'#fff'],[CRK(x+2,y-20,y+22),R]],
 16:(x,y)=>[[`M${x-30},${y-16} h18 v12 h18 v12 h18 v12`,N],[PIGGY(x-12,y-12,.3),R,PNK],[GLAS(x+16,y-14,.5),FRN]],
 17:(x,y)=>[[SEAL(x,y-16,12),R,'#fff'],[`M${x},${y-4} L${x-18},${y+14} M${x},${y-4} L${x+18},${y+14}`,BRN],[SACK(x-20,y+26,.25),YD,LYL],[`M${x+12},${y+18} h18 M${x+12},${y+26} h18`,BLU]],
 18:(x,y)=>[[BALE(x+12,y+4,.35),N,'#fff'],[ARW(x-2,y-6,x-28,y-20,6),G],[BOX3(x-24,y+22,.22),FRN,LFR],[ARW(x-28,y+8,x-6,y+16,6),FRN]],
 20:(x,y)=>[[BOLL(x,y+4,.9),YD,'#FFF3C4'],[RAYS(x,y,24,32,8),Y]],
 23:(x,y)=>[[DOMI(x+18,y+24,13,40,0)+DOMI(x,y+24,13,40,-14)+DOMI(x-18,y+24,13,40,-26),R,'#fff']],
 25:(x,y)=>[[SHORE(x-32,y,12,22)+SHORE(x+20,y,12,22),BRN,PAP],[`M${x-20},${y} h40 M${x-20},${y} Q${x},${y+18} ${x+20},${y}`,N],[GEAR(x,y-14,7),G]],
 27:(x,y)=>[[SIGN(x-28,y-26,56,26),G,LGN],[KEY(x-12,y-13,.35),YD]],
 29:(x,y)=>[[CROWNR(x,y+20,.32,24),YD,Y],[CI(x,y-6,26),YD]],
 31:(x,y)=>[[EGO(x-30,y-18,.1),N,SAND],[KEY(x-4,y+2,.5),YD],[ARW(x+22,y+4,x+28,y+24,5),R]],
 33:(x,y)=>[[ARW(x+30,y+6,x-30,y+6,6),N],[HS(x+18,y-10).replace(/ M[^M]*h56$/,''),BRN],[KEY(x-28,y-12,.35),YD]]};
/* MCARD: كارت مرجع صغير (٧٢×٦٤) برقمه ورسمته؛ x,y المركز */
function MCARD(o,x,y,n){P(o,RC(x-34,y-30,68,62),G,3,.3,'#fff');BADGE2(o+.08,x+32,y-28,AD(n),G);(CICON[n]||(()=>[]))(x,y).forEach(([d,c,f],j)=>P(o+.12+j*.08,d,c,2.5,.3,f))}
/* أيقونات تانية للأجزاء (من رسمات الدروس ١–٤) */
const ICN={
 house1:(x,y)=>[[HS(x,y),N,SAND]],
 crack:(x,y)=>[[HS(x+6,y),BRN,PAP],[CRK(x-1,y-4,y+20)+CRK(x+13,y-4,y+20),R],[FHAND(x-40,y+6,.35),FRN,LFR]],
 seals:(x,y)=>[[EGO(x-26,y-24,.16),N,SAND],[SEAL(x-14,y-6,7)+SEAL(x+10,y-6,7)+SEAL(x-14,y+16,7)+SEAL(x+10,y+16,7),GR,'#eef0f0']],
 shield:(x,y)=>[[SHD(x,y-2,2.2),N,'#EEF8F1']],
 link:(x,y)=>[[LINK(x-11,y,10),R],[`M${x-30},${y+22} h18 M${x+12},${y+22} h18`,BLU]],
 canal:(x,y)=>[[`M${x-30},${y-20} h18 M${x+12},${y-20} h18`,BLU],[`M${x-4},${y-20} q8,20 0,44`,BLU],[ARW(x+18,y+8,x+18,y-10,6),G]],
 map:(x,y)=>[[EGO(x-26,y-24,.16),N,SAND],[`M${x+12},${y+24} v-26 h14 v26`,BRN]],
 fist:(x,y)=>[[HAND(x,y+10,1.5),N,SKIN]],
 stairs:(x,y)=>[[STUP(x-30,y+22,15,11,4),N],[CROWN(x+22,y-14,.11),YD,Y]],
 econ:(x,y)=>[[SAFE(x-16,y+24,.42),N,'#fff'],[SHD(x+18,y-8,1.1),N,'#EEF8F1']]};
const DRAWI=(o,k,x,y)=>{if(typeof k=='number')return MCARD(o,x,y,k);ICN[k](x,y).forEach(([d,c,f],j)=>P(o+j*.08,d,c,3,.4,f))};

/* ---- تخطيط السؤال ---- */
const SZS=[[22,34,20,36,21,31],[21,32,19,34,20,29],[20,30,18,32,19,28],[19,28,17,30,18,26],[18,27,16,28,17,25],[17,25,15,26,16,23],[16,24,15,25,15,22]];
function QPARTS(Q){const qt=toks(SP[Q.id+'-س']);
 const TIa=s=>Array.isArray(s)?TI(s[0],s[1],qt):TI(s,0,qt);const rng=(Q.qr||[[null,null,N]]).map(([f,e,c,gp])=>{const a=f==null?qt.findIndex(w=>w.startsWith('«')):TIa(f);let b;if(e)b=TIa(e);else{b=qt.length-1;if(Q.ch){b=qt.indexOf('(أ)')-1}}return [a,b,c||N,gp||0]});
 let chs=null;if(Q.ch){chs=['أ','ب','ج','د'].map((l,k,A)=>{const a=qt.indexOf('('+l+')'),b=k<3?qt.indexOf('('+A[k+1]+')')-1:qt.length-1;return {l,a,b}})}
 const at_=toks(SP[Q.id+'-ج']);let a0=Q.a0!=null?TI(Q.a0,0,at_):at_.findIndex(w=>w.startsWith('«')||/^\(.\)$/.test(w));if(a0<0)a0=1;
 /* «ودي إجابة اجتهادية» بتتقال مرة واحدة في 6C.38؛ الإجابات بعدها من غيرها، والبادج «اجتهاد · ص…» بيظهر مع أول الإجابة */
 const tl=at_.length,end=tl-1,nl=(Q.anl||[]).map(([s,n,bk])=>TI(s,n||0,at_)-(bk||0)),t0=-1;
 return {qt,rng,chs,at:at_,a0,tl,end,nl,t0}}
/* محاكاة لفّ نص طريقة الحل: عدد السطور */
function MLINES(Q,w,sz){let n=1,cw=0,first=true;Q.m.forEach(op=>{if(op[0]=='t'){const ws=op[1].split(/\s+/);ws.forEach(s=>{const tw=EW(s,sz)+sz*.56;if(!first&&cw+tw>w){n++;cw=0}first=false;cw+=tw})}else if(op[0]=='nl'){n++;cw=0;first=true}});return n}
function QLAY(Q){const p=QPARTS(Q),top=Q.top||78,X0=20,X1=1046,bs='اجتهاد · '+Q.ap,bw=EW(bs,15)+24;
 const nic=Q.m.filter(o=>o[0]=='ic').length,slot=nic?Math.max(110,nic*88):0;
 for(const sz of SZS){const [qs,ql,cs,crow,as,al]=sz,qw=X1-56-(X0+50);let qn=0;
  let gq=0;p.rng.forEach(([a,b,c,gp])=>{qn+=LAY(p.qt.slice(a,b+1),qw,qs).length;gq+=gp});
  const qh=Math.max(18+gq+qn*ql+(p.chs?2*crow+4:0)+(Q.qx||0)+10,Q.qmin||110);
  const aw=X1-24-(X0+16),an=LAY(p.at.slice(0,p.end+1),aw,as,new Set(p.nl),aw-bw-50-(Q.jr||0)).length+(p.t0>0?LAY(p.at.slice(p.t0),aw,as).length:0),ah=14+an*al+10;
  const ms=Math.min(19,as+1),ml=MLINES(Q,X1-14-(X0+46+slot+(nic?36:0)),ms),mh=Math.max(nic?100:56,18+ml*(ms+10)+14),tot=qh+8+mh+8+ah;
  if(top+tot<=526||sz==SZS[SZS.length-1]){const y1=top+qh,m0=y1+8,m1=m0+mh,a0=m1+8;return {p,sz,top,X0,X1,qh,qw,bw,bs,ms,slot,nic,q:{y0:top,y1},mb:{x0:X0,x1:X1,y0:m0,y1:m1},ab:{x0:X0,x1:X1,y0:a0,y1:a0+ah},an}}}}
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
 if(CUR.some(k=>k.p)){const i=PZMAX(),v=+CUR.filter(k=>k.p)[i].v;CDR2(atp(i),X0+23,y0+92,13,Math.round(v))}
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
function QQ(Q){L(Q.id+'-س',()=>QS(Q));L(Q.id+'-ح',()=>QMT(Q));L(Q.id+'-ج',()=>QJ(Q))}
