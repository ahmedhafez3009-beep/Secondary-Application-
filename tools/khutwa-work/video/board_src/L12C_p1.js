/* ============ L12C_p1: محرك «قالب ركن الامتحان» (نسخة L11C_p1 = L7D_p1: السؤال ← طريقة الحل ← الإجابة) + أيقونات كروت الدرس ١٢
   إضافة L12C: Q.chEnd = كلمة بعد آخر اختيار (لو السؤال فيه نقطة تانية بعد الاختيارات)، وQ.q2 = [من,لحد] النقطة التانية بتتكتب تحت الاختيارات، وQ.q2h ارتفاعها ============ */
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
/* v9: كلمات ⟦؟⟧ (مستنية تأكيد من الصفحة) بتتقال في الترجمة بس، وما بتتكتبش على السبورة */
const SKW=w=>/[⟦⟧]/.test(w);
/* v10: الكلمات من ⟦ لحد ⟧ (حتى لو العلامة فيها أكتر من كلمة) ما بتتكتبش */
const SKIDX=()=>{const t=TKS(),s=new Set();let d=0;t.forEach((k,i)=>{const o=(k.w.match(/⟦/g)||[]).length,c=(k.w.match(/⟧/g)||[]).length;if(d>0||o)s.add(i);d+=o-c});return s};
/* v11: السنة المنطوقة كلام («ألف وتسعمية اتنين وخمسين») بتتكتب «١٩٥٢م» على أول كلمة، والباقي بيتقال بس */
const YRW={'وتسعمية اتنين وخمسين':'١٩٥٢م','وتسعمية خمسة وخمسين':'١٩٥٥م','وتسعمية ستة وخمسين':'١٩٥٦م','وتسعمية ستة وستين':'١٩٦٦م'};
const YRD={};
function FLOW(i0,i1,x,y,w,sz,col,lh,opt={}){const t=TKS(),idx=[],sk=SKIDX();for(let i=i0;i<=i1;i++){if(sk.has(i))continue;
  if(NRM(t[i].w)=='ألف'&&i+3<=i1){const k=[1,2,3].map(j=>NRM(t[i+j].w)).join(' ');if(YRW[k]){YRD[i]=YRW[k]+t[i+3].w.replace(/^[^،.؟:»]*/,'');idx.push(i);i+=3;continue}}
  idx.push(i)}
 const WD=i=>YRD[i]!=null?YRD[i]:t[i].w;const ws=idx.map(WD);
 const nl=new Set((opt.nl||[]).map(i=>idx.indexOf(i)).filter(j=>j>=0)),lines=LAY(ws,w,sz,nl,opt.w0),ch=[],cut=new Set(opt.cut||[]),cf=opt.cf||(()=>col);
 lines.forEach((ln,li)=>{let c=null;ln.forEach(j=>{const i=idx[j];if(!c||c.n>=(opt.mx||1)||cut.has(i)||cf(i)!=c.col||i!=c.b+1){c={a:i,b:i,n:1,ws:[WD(i)],li,col:cf(i)};ch.push(c)}else{c.b=i;c.n++;c.ws.push(WD(i))}})});
 ch.forEach((c,k)=>{const o=t[c.a].s/OS+(opt.dt||0),s=c.ws.join(' ').replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);if(!k||ch[k-1].li!=c.li)W(o,x,y+c.li*lh,s,sz,c.col);else WC(o,s,c.col);c.it=LASTW});
 return {ch,n:lines.length,last:y+(lines.length-1)*lh}}
function HLR(ch,a,b,o,col,deco){ch.forEach(c=>{if(c.a>=a&&c.b<=b){c.it.hl=T0+o*OS;c.it.hc=col;c.it.hd=deco}})}
const STEP=(o,x,y,n,col)=>{P(o,RR(x,y,30,30,7),col,2.5,.25,'#fff');W(o+.08,x+15,y+22,n,18,col,'middle')};

/* ---- تخطيط السؤال ---- */
const SZS=[[22,34,20,36,21,31],[21,32,19,34,20,29],[20,30,18,32,19,28],[19,28,17,30,18,26],[18,27,16,28,17,25],[17,25,15,26,16,23],[16,24,15,25,15,22],[15,22,14,23,14,21]];
function QPARTS(Q){const qt=toks(SP[Q.id+'-س']);
 const rng=(Q.qr||[[null,null,N]]).map(([f,e,c,gp])=>{const a=f==null?qt.findIndex(w=>w.startsWith('«')):TI(f,0,qt);let b;if(e)b=TI(e,0,qt);else{b=qt.length-1;if(Q.ch){b=qt.indexOf('(أ)')-1}}return [a,b,c||N,gp||0]});
 let chs=null;if(Q.ch){chs=['أ','ب','ج','د'].map((l,k,A)=>{const a=qt.indexOf('('+l+')'),b=k<3?qt.indexOf('('+A[k+1]+')')-1:(Q.chEnd?TI(Q.chEnd,0,qt)-1:qt.length-1);return {l,a,b}})}
 const at_=toks(SP[Q.id+'-ج']);let a0=Q.a0!=null?TI(Q.a0,0,at_):at_.findIndex(w=>w.startsWith('«')||/^\(.\)/.test(w));
 /* «ودي إجابة اجتهادية» بتتقال مرة واحدة في 6C.38؛ الإجابات بعدها من غيرها، والبادج «اجتهاد · ص…» بيظهر مع أول الإجابة */
 const tl=at_.length,end=tl-1,nl=(Q.anl||[]).map(([s,n,bk])=>TI(s,n||0,at_)-(bk||0)),t0=-1;
 return {qt,rng,chs,at:at_,a0,tl,end,nl,t0}}
/* محاكاة لفّ نص طريقة الحل: عدد السطور */
function MLINES(Q,w,sz){let n=1,cw=0,first=true;Q.m.forEach(op=>{if(op[0]=='t'){const ws=op[1].split(/\s+/);ws.forEach(s=>{const tw=EW(s,sz)+sz*.56;if(!first&&cw+tw>w){n++;cw=0}first=false;cw+=tw})}else if(op[0]=='nl'){n++;cw=0;first=true}});return n}
function QLAY(Q){const p=QPARTS(Q),top=Q.top||78,X0=20,X1=1046,bs='اجتهاد · '+Q.ap,bw=EW(bs,15)+24;
 const nic=Q.m.filter(o=>o[0]=='ic').length,slot=nic?Math.max(110,nic*88):0;
 for(const sz of SZS){const [qs,ql,cs,crow,as,al]=sz,qw=X1-56-(X0+50);let qn=0;
  let gq=0;p.rng.forEach(([a,b,c,gp])=>{qn+=LAY(p.qt.slice(a,b+1),qw,qs).length;gq+=gp});
  const qh=Math.max(18+gq+qn*ql+(p.chs?(Q.c1?4:2)*crow+4:0)+(Q.qx||0)+(Q.q2h||0)+10,Q.qmin||110);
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
 if(p.chs){Q.C={};p.chs.forEach(({l,a,b},k)=>{const col=Q.c1?0:k%2,row=Q.c1?k:k>>1,cx=col?(X0+X1)/2-22:X1-36,cy=y+crow*(row+1)-4;
  P(t[a].s/OS,CI(cx,cy-7,14),N,2.5,.25,'#fff');W(t[a].s/OS+.05,cx,cy,l,17,N,'middle');
  const f=FLOW(a+1,b,cx-24,cy,Q.c1?qw-20:440,cs,N,crow);Q.C[l]={f,a,b,cx,cy}})}
 if(Q.q2){const nr=Q.c1?4:2,ya=y+crow*nr+ql*.9,a2=TI(Q.q2[0],0),b2=Q.q2[1]?TI(Q.q2[1],0):t.length-1;Q.F.push(FLOW(a2,b2,X1-56,ya,qw,qs,N,ql))}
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
 const m=/^\((.)\)/.exec(t[p.a0].w);if(m&&Q.C){const c=Q.C[m[1]],o=t[p.a0].s/OS;P(o,CI(c.cx,c.cy-7,21),G,4,.4);HLR(c.f.ch,c.a,c.b,o,G,'underline')}
 const o=t[Math.min(1,t.length-1)].s/OS+.1,bw=Lo.bw;
 P(o,RR(b.x0+46,b.y0+9,bw,28,14),YD,2.5,.3,'#FFF4D6');W(o+.1,b.x0+46+bw-12,b.y0+29,Lo.bs,15,YD);chime(o);
 if(Q.jf)Q.jf(Lo)}
/* سؤال كامل = ٣ سطور في خلية واحدة */
function QQ(Q){L(Q.id+'-س',()=>QS(Q));L(Q.id+'-ح',()=>QMT(Q));L(Q.id+'-ج',()=>QJ(Q))}
/* ---- مساعدات الدرس ١٢ هنا ---- */
const AD=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
/* ورقة الحلف وعليها إكس */
const PACTX=(x,y,s=1)=>RC(+F(x-16*s),+F(y-22*s),+F(32*s),+F(44*s))+`M${F(x-9*s)},${F(y-12*s)} h${F(18*s)} M${F(x-9*s)},${F(y-2*s)} h${F(18*s)} `;
/* سور بين مجموعتين وفيه باب مفتوح */
const WALLD=(x,y,s=1)=>RC(+F(x-30*s),+F(y-26*s),+F(60*s),+F(52*s))+`M${F(x-30*s)},${F(y-8*s)} h${F(60*s)} M${F(x-30*s)},${F(y+10*s)} h${F(60*s)} M${F(x-6*s)},${F(y+26*s)} v${F(-28*s)} h${F(14*s)} v${F(28*s)} `;
/* أيقونات كروت الدرس ١٢ الصغيرة (مركز x,y؛ تقريبًا ٦٠×٦٠): ١ الدرع والقِبلة · ٢ الجزائر في نص أربع خانات · ٣ اليمن بتلات خانات وباب المندب · ٤ الضل اللي اتشال والسور اللي وقع · ٥ أربع موبايلات وسماعة */
const CICON={
 1:(x,y)=>[[SHLD(x,y+12,.4),G,LGN],[FIRE(x-24,y+4,.25),R,LRD]],
 2:(x,y)=>[[CTRYB('جزائر',x-12,y-16,.2),BRN,PAP],[RC(x+14,y-22,12,12)+RC(x-28,y-22,12,12)+RC(x+14,y+10,12,12)+RC(x-28,y+10,12,12),N]],
 3:(x,y)=>[[CTRYB('يمن',x-18,y-6,.5),BRN,PAP],[CI(x-14,y+10,4),R,R],[RC(x-24,y-24,12,12)+RC(x-6,y-24,12,12)+RC(x+12,y-24,12,12),N]],
 4:(x,y)=>[[PACTX(x+16,y-4,.6),N,'#fff'],[XX(x+16,y-4,1),R],[WALLD(x-16,y+6,.45),BRN,PAP]],
 5:(x,y)=>[[PH8(x-24,y-20,14,24)+PH8(x+10,y-20,14,24)+PH8(x-24,y+8,14,24)+PH8(x+10,y+8,14,24),N,'#fff'],[RADIO(x+4,y+10,.3),PUR]]};
function MCARD(o,x,y,n){P(o,RC(x-34,y-30,68,62),G,3,.3,'#fff');BADGE2(o+.08,x+32,y-28,AD(n),G);(CICON[n]||(()=>[]))(x,y).forEach(([d,c,f],j)=>P(o+.12+j*.08,d,c,2.5,.3,f))}
const ICN={
 book:(x,y)=>[[OBOOK(x,y-6,.9),G,LGN]],
 radio:(x,y)=>[[RADIO(x,y+10,.6),PUR,LPU]],
 bab:(x,y)=>[[CTRYB('يمن',x-34,y-14,.9),BRN,PAP],[CI(x-26,y+18,6),R,R]],
 pact:(x,y)=>[[PACTX(x,y,1),N,'#fff'],[XX(x,y,1.6),R]],
 pic:(x,y)=>[[RC(x-34,y-24,68,48),GR,'#f4f6f5'],[`M${x-26},${y+16} l16,-18 l12,10 l10,-8 l14,16`,GR]],
 rtbl:(x,y)=>[[RTBL(x,y,30,9),BLU,LBL]],
 phret:(x,y)=>[[PH8(x-14,y-24,28,46),N,'#fff'],[ARW(x+34,y-4,x+18,y-4,6),G],[XX(x+30,y-22,.8),R]],
 shield:(x,y)=>[[SHLD(x,y+18,.45),G,LGN]],
 hands:(x,y)=>[[HSHK(x,y,.5),G,LGN]],
 wall:(x,y)=>[[WALLD(x,y,.9),BRN,PAP],[ARW(x-44,y-30,x-30,y-14,6)+ARW(x+44,y-30,x+30,y-14,6),R]],
 crate:(x,y)=>[[CRATE(x,y+10,.9),BRN,PAP],[MBAG(x+30,y+12,.4),YD,LYL]],
 spkpact:(x,y)=>[[RADIO(x-10,y+10,.5),PUR,LPU],[CI(x+26,y-6,11),N,'#fff'],[`M${x+18},${y-12} l14,10 M${x+20},${y} l10,-12`,GR]]};
const DRAWI=(o,k,x,y)=>{if(typeof k=='number')return MCARD(o,x,y,k);ICN[k](x,y).forEach(([d,c,f],j)=>P(o+j*.08,d,c,3,.4,f))};
