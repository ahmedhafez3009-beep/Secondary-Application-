// usage: node L8B_gp.js id  → item start times inside the line + the word spoken at each big gap
const { chromium } = require('playwright');
(async()=>{const id=process.argv[2];const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+process.env.BOARD);await p.waitForTimeout(700);
const r=await p.evaluate(id=>{const K=window.__K,l=K.LINES.find(x=>x.id==id);const st=K.IT.map(i=>i.t).concat(K.CAM.filter((c,i)=>i%2==1).map(c=>c[0])).filter(t=>t>=l.t-.3&&t<l.t+l.d).sort((a,b)=>a-b);const out=[];
 for(let i=1;i<st.length;i++)if(st[i]-st[i-1]>2.2){const t=st[i-1]-l.t;const w=l.tk.filter(k=>k.s<=t+.01).slice(-1)[0];out.push((st[i]-st[i-1]).toFixed(2)+'s after +'+t.toFixed(1)+' word: '+(w&&w.w))}
 return out},id);console.log(r.join('\n'));await b.close()})();
