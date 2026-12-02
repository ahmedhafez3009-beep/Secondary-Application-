// usage: node L8B_cells.js [fromLineId] [toLineId] → one frame per cell: just before each camera move (final state of the cell), c_<n>.png ; prints list
const { chromium } = require('playwright');
(async()=>{const [a,z]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1296,height:900}});
await p.goto('file://'+process.env.BOARD);await p.waitForTimeout(1000);
const ts=await p.evaluate(([a,z])=>{const K=window.__K;const L=K.LINES;const t0=a?L.find(l=>l.id==a).t:0,t1=z?(l=>l.t+l.d)(L.find(l=>l.id==z)):K.END+1;
 const mv=K.CAM.filter((c,i)=>i%2==1&&i>1).map(c=>c[0]).filter(t=>t>t0+.2&&t<=t1+.3);return mv.map(t=>{const l=L.filter(x=>x.t<=t-.06).slice(-1)[0];return [t-.06,l?l.id:'']})},[a,z]);
let n=0;for(const [t,id] of ts){await p.evaluate(t=>window.__K.seek(t),t);await p.waitForTimeout(100);await (await p.$('#stage')).screenshot({path:'c_'+(n++)+'.png'});console.log(n-1,id,t.toFixed(1))}
await b.close()})();
