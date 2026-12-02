/* ============ L12D_p2: رسومات الدرس ١٢ المشتركة (نفس L12B_p1/p3/p4) + أيقونات «طريقة الحل» ============ */
/* خرايط (lon,lat) بنفس إسقاط الدرس ١٠ (٦ بكسل للدرجة عرض، ٨ طول، × s) */
const YEMP=[[42.7,16.4],[43.3,13.6],[43.5,12.7],[45,12.8],[48.5,14],[52.2,15.6],[53.1,16.6],[52,19],[49,18.6],[47,17],[44.2,17.4],[43.2,17.3]];
const YEMN=[[42.7,16.4],[43.3,13.6],[44.6,13.4],[45.6,14.6],[46,15.6],[45.4,17.3],[44.2,17.4],[43.2,17.3]];
const SAFP=[[17,-29],[20,-22],[27,-22],[32,-24],[33,-27],[30,-31],[26,-34],[20,-35],[18,-32]];
const IRQP=CTR['عراق'];
const PBX=pts=>[Math.min(...pts.map(p=>p[0])),Math.max(...pts.map(p=>p[1]))];
const PB=(pts,x,y,s,ref)=>{const [l0,t0]=PBX(ref||pts);return pts.map((p,i)=>(i?'L':'M')+F(x+(p[0]-l0)*6*s)+','+F(y+(t0-p[1])*8*s)).join(' ')+' Z '};
const PBP=(pts,lon,lat,x,y,s)=>{const [l0,t0]=PBX(pts);return [+F(x+(lon-l0)*6*s),+F(y+(t0-lat)*8*s)]};
/* البحر الأحمر سكيتش: px=x+(lon-32)*s ، py=y+(30-lat)*s */
const RSW=[[32.3,30],[32.6,29.5],[33.6,27.2],[35.6,23.8],[37.3,19.5],[38.6,17.5],[39.7,15.3],[41.7,13.2],[43.3,11.6]];
const RSE=[[34.9,29.5],[35.5,28],[36.6,25.9],[38.3,23.5],[39.2,21.4],[40.8,19],[42.4,16.5],[43.3,13.5],[43.6,12.7],[45,12.8]];
const RSX=(lon,lat,x,y,s)=>[+F(x+(lon-32)*s),+F(y+(30-lat)*s)];
const RSL=(pts,x,y,s)=>pts.map((p,i)=>(i?'L':'M')+RSX(p[0],p[1],x,y,s).join(',')).join(' ')+' ';
/* خريطة البحر الأحمر: الشطين + ميّه؛ يرجع نقطة باب المندب */
function RSEA(o,x,y,s){P(o,RSL(RSW,x,y,s)+RSL(RSE,x,y,s),N,3,.5);P(o+.2,WV(+F(x+3*s),+F(y+9*s),2,+F(1.4*s))+WV(+F(x+5.5*s),+F(y+13*s),2,+F(1.2*s)),BLU,2,.3);return RSX(43.4,12.6,x,y,s)}
/* إيد خاطفة (نفس رسمة L8A_p1/L11B_p2) */
const GRABA=(x,y,s=1)=>RC(+F(x+16*s),+F(y-14*s),+F(110*s),+F(28*s))+`M${F(x+30*s)},${F(y-14*s)} v${F(28*s)} M${F(x+38*s)},${F(y-14*s)} v${F(28*s)} `;
const GRABH=(x,y,s=1)=>`M${F(x+16*s)},${F(y-12*s)} q${F(-22*s)},${F(-4*s)} ${F(-26*s)},${F(6*s)} q${F(10*s)},${F(2*s)} ${F(14*s)},${F(4*s)} q${F(-14*s)},${F(6*s)} ${F(-12*s)},${F(12*s)} q${F(12*s)},0 ${F(24*s)},${F(2*s)} Z `;
/* موبايل صاحبك وعليه إيد خاطفة جاية من اليمين؛ يرجع [أول عنصر للإيد، آخر عنصر] علشان تتشال بعدين */
function GPH(o,x,y,w,h,col,fl){PHO(o,x,y,w,h,fl===true);const a=IT.length,s=+F(w/100);P(o+.25,GRABA(+F(x+w*.7),+F(y+h*.45),s),col||OLV,3,.3,'#fff');P(o+.32,GRABH(+F(x+w*.7),+F(y+h*.45),s),N,2.5,.2,SKIN);return [a,IT.length]}
/* أنواع الدعم الأربعة (أيقونات 12A.3): ٠ سياسي = طالبين قدام باب مكتب، ١ عسكري = طالبين كتف في كتف، ٢ إعلامي = فويس نوت لفقاعات جروبات، ٣ ثقافي = طالبين قدامهم كتاب. (x,y) المنتصف */
const SUPC=[BLU,KHK,PUR,G],SUPL=['سياسي','عسكري','إعلامي','ثقافي'];
const SUP4=[
 (o,x,y,s=1)=>{P(o,RC(+F(x+6*s),+F(y-40*s),+F(34*s),+F(70*s))+CI(+F(x+34*s),+F(y-4*s),+F(2.5*s)),N,3,.3,'#fff');P(o+.1,MAN(+F(x-14*s),+F(y-26*s),+F(56*s))+MAN(+F(x-36*s),+F(y-26*s),+F(56*s)),BLU,3,.3)},
 (o,x,y,s=1)=>{P(o,MAN(+F(x+12*s),+F(y-36*s),+F(66*s))+MAN(+F(x-12*s),+F(y-36*s),+F(66*s)),KHK,3,.3);P(o+.12,`M${F(x-24*s)},${F(y-6*s)} Q${x},${F(y-16*s)} ${F(x+24*s)},${F(y-6*s)}`,KHK,4,.2)},
 (o,x,y,s=1)=>{P(o,WAVES(+F(x+22*s),+F(y+2*s),.9*s)+CI(+F(x+22*s),+F(y+2*s),+F(4*s)),PUR,3,.3);P(o+.12,GRPB(+F(x-40*s),+F(y-34*s),+F(34*s),+F(24*s))+GRPB(+F(x-40*s),+F(y+4*s),+F(34*s),+F(24*s)),PUR,2.5,.3,LPU)},
 (o,x,y,s=1)=>{P(o,MAN(+F(x+28*s),+F(y-34*s),+F(60*s))+MAN(+F(x-28*s),+F(y-34*s),+F(60*s)),G,3,.3);P(o+.12,`M${x},${F(y+4*s)} q${F(-14*s)},${F(-8*s)} ${F(-26*s)},0 v${F(22*s)} q${F(12*s)},${F(-8*s)} ${F(26*s)},0 q${F(14*s)},${F(-8*s)} ${F(26*s)},0 v${F(-22*s)} q${F(-12*s)},${F(-8*s)} ${F(-26*s)},0 v${F(22*s)}`,G,2.5,.3,LGN)}];
/* خانة نوع دعم: إطار + أيقونة */
function SUPB(o,k,x,y,s=1){P(o,RR(+F(x-48*s),+F(y-46*s),+F(96*s),+F(92*s),+F(12*s)),SUPC[k],3,.3,'#fff');SUP4[k](o+.1,x,y,.85*s)}
/* سماعة «صوت العرب» على عمود + موجاتها: x العمود، y الأرض */
function SWT(o,x,y,s=1){P(o,HORN(x,y,s),PUR,3,.3,LPU);P(o+.12,HWAV(x,y,s),PUR,3,.3)}
/* تاج عليه إكس (حكم الإمام / الملكي) ومبنى بعمدان (جمهوري) */
function CRWX(o,x,y,s=1){P(o,CROWN(x,y,s),YD,3,.3,LYL);P(o+.15,XX(x,+F(y-36*s),2.4*s),R,5,.25)}
const REPB=(o,x,y,s=1)=>P(o,RTEMP(x,y,s),N,3,.4,'#fff');
/* تلات أيقونات: الحرية (ميزان مفتوح = إيد بتطير حمامة) والمساواة (=) والتنمية (سهم طالع) */
const FREEI=(x,y,s=1)=>DOVE(x,y,s);
const EQI=(x,y,s=1)=>`M${F(x-16*s)},${F(y-6*s)} h${F(32*s)} M${F(x-16*s)},${F(y+6*s)} h${F(32*s)} `;
const UPI=(x,y,s=1)=>`M${F(x-20*s)},${F(y+18*s)} L${F(x-4*s)},${y} L${F(x+6*s)},${F(y+8*s)} L${F(x+20*s)},${F(y-16*s)} M${F(x+20*s)},${F(y-16*s)} l${F(-12*s)},${F(2*s)} M${F(x+20*s)},${F(y-16*s)} l${F(1*s)},${F(12*s)} `;
function FES(o,k,x,y,s=1){if(k==0)P(o,FREEI(+F(x+4*s),+F(y+6*s),.8*s),BLU,3,.3,'#fff');else if(k==1)P(o,EQI(x,y,s),G,5,.3);else P(o,UPI(x,y,s),YD,5,.3)}
/* نتيجة حيطة فيها تاريخ: ورقة (x,y,w,h) */
function CALD(o,x,y,w,h){P(o,CALW(x,y,w,h),N,3,.3,'#fff')}
/* سور بين مجموعتين */
const WALLB=(x,y,w,h)=>BRICKS(x,y,w,h,3);
/* باب سجن بقضبان: x,y الركن الشمال-العلوي */
const JAIL=(x,y,w,h)=>RC(x,y,w,h)+PT(4).map(i=>`M${F(x+w*(i+1)/5)},${y} V${y+h} `).join('')+`M${x},${F(y+h*.45)} h${w} `;
/* مانديلا سكيتش (رسم تخيّلي): راجل بشعر أبيض قصير */
function MAND(o,x,y,h,lab){P(o,MAN(x,y,h),N,3,.45);const r=h*.15;P(o+.15,`M${F(x-r*1.05)},${F(y+r*.7)} Q${x},${F(y-r*.45)} ${F(x+r*1.05)},${F(y+r*.7)}`,GR,4,.25);if(lab!==false)W(o+.25,x,+F(y+h+20),'رسم تخيّلي',14,GR,'middle')}
/* درع عليه شرخ */
function SHCK(o,x,y,s,col){P(o,SHLD(x,y,s),col||ARB,3,.3,'#fff');P(o+.15,CRK(+F(x+2*s),+F(y-46*s),+F(y+10*s)),R,3,.25)}
/* إيد مصر بتساعد (سهم أخضر) */
const HELPA=(x1,y1,x2,y2)=>ARW(x1,y1,x2,y2,10);

/* ورقة الحلف: x,y الركن، w,h */
const PACT=(x,y,w,h)=>TREATY(x,y,w,h);
/* طابور ماشي ورا واحد (التبعية): x أول واحد، y أعلى الراس */
const QUEUE=(x,y,h,n=4,g=34)=>PT(n).map(i=>MAN(x-i*g,y,h)).join('')+ARW(x-(n-1)*g-20,y+h*.5,x-(n-1)*g-50,y+h*.5,7);
/* ضل كحلي (الشلة الإنجليزي من الدرس ١٠) فوق خريطة */
const SHAD=(x,y,rx,ry)=>EL(x,y,rx,ry);
/* ورقة متكرمشة */
const CRUMP=(x,y,s=1)=>`M${F(x-30*s)},${F(y-20*s)} l${F(14*s)},${F(-8*s)} l${F(12*s)},${F(6*s)} l${F(16*s)},${F(-6*s)} l${F(12*s)},${F(12*s)} l${F(-4*s)},${F(16*s)} l${F(8*s)},${F(14*s)} l${F(-18*s)},${F(10*s)} l${F(-14*s)},${F(-6*s)} l${F(-16*s)},${F(6*s)} l${F(-8*s)},${F(-18*s)} Z M${F(x-14*s)},${F(y-10*s)} l${F(10*s)},${F(12*s)} M${F(x+6*s)},${F(y-6*s)} l${F(-4*s)},${F(16*s)} `;
/* مجموعة ناس: n راس صغيرة */
const GRPM=(x,y,n,h,g)=>PT(n).map(i=>MAN(x-i*g,y,h)).join('');
/* ختم أحمر بإكس (رفض) */
function XSTAMP(o,x,y,r){P(o,SEAL(x,y,r),R,4,.3,'#fff');P(o+.12,XX(x,y,r/11),R,5,.2)}
/* أفريقيا وجنوبها: يرجع مركز جنوب إفريقيا */
function AFSA(o,o2,x,y,s){P(o,AFRI(x,y,s),AFR,3,.4,LAF);P(o2,GPATH(SAFP,x,y,s),R,3,.3,LRD);return GXY(25,-29,x,y,s)}

const AD=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const LEGS3=(x,y)=>PH8(x-10,y-28,20,32)+`M${x-6},${y+4} l-14,22 M${x},${y+4} v22 M${x+6},${y+4} l14,22 `;
const ICN={
 tri:(x,y)=>[[LEGS3(x,y),N,'#fff']],
 grp3:(x,y)=>[[PH8(x-9,y-14,18,30),N,'#fff'],[CI(x-26,y-18,9)+CI(x+26,y-18,9)+CI(x,y+30,9),G,LGN]],
 lock4:(x,y)=>[[LOCK(x,y-22,.8),YD,LYL],[RC(x-30,y+6,12,12)+RC(x-14,y+6,12,12)+RC(x+2,y+6,12,12)+RC(x+18,y+6,12,12),N,'#fff']],
 sup4:(x,y)=>[[RR(x-28,y-28,24,24,5),BLU,'#fff'],[RR(x+4,y-28,24,24,5),KHK,'#fff'],[RR(x-28,y+4,24,24,5),PUR,'#fff'],[RR(x+4,y+4,24,24,5),G,'#fff']],
 table:(x,y)=>[[RC(x-30,y-26,60,52)+`M${x},${y-26} v52 M${x-30},${y-8} h60`,N,'#fff']],
 un:(x,y)=>[[EL(x,y+14,30,9),BRN,CREAM],[GLOBE(x,y-14,13),BLU,LBL]],
 sp4:(x,y)=>[[RADIO(x,y+10,.6),PUR,LPU]],
 radio:(x,y)=>[[HORN(x+16,y+28,.7),PUR,LPU],[HWAV(x+16,y+28,.7),PUR]],
 azhar:(x,y)=>[[DOME(x,y+26,.7),N,'#fff']],
 field:(x,y)=>[[FIELD(x-32,y-22,64,44),G,LGN]],
 alfa:(x,y)=>[[MAN(x+12,y-30,56),G],[`M${x+3},${y-12} L${x+21},${y+5}`,R],[MAN(x-16,y-34,56),BRI]],
 cant:(x,y)=>[[CANT(x,y+22,.8),BRN,CREAM]],
 braid:(x,y)=>[[BRAID(x-32,y,x+32,0)+BRAID(x-32,y,x+32,1)+BRAID(x-32,y,x+32,2),BRN]],
 star:(x,y)=>[[STAR(x,y,12),R,R],[ARW(x-36,y,x-16,y,6)+ARW(x+36,y,x+16,y,6)+ARW(x,y+34,x,y+16,6),YD]],
 erase:(x,y)=>[[HORN(x+14,y+26,.6),PUR,LPU],[XX(x,y-4,2.2),R]]};
const DRAWI=(o,k,x,y)=>ICN[k](x,y).forEach(([d,c,f],j)=>P(o+j*.08,d,c,3,.4,f));
