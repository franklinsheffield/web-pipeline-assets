const {chromium}=require('playwright');
(async()=>{const jobs=[];for(let i=1;i<=7;i++)jobs.push([`newyear.html?s=${i}`,`out/new-year/slide${i}.jpg`]);
const b=await chromium.launch();for(const [u,o] of jobs){const p=await b.newPage({viewport:{width:1080,height:1350}});await p.goto('file://'+process.cwd()+'/'+u);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:o,type:'jpeg',quality:92});await p.close();}await b.close();})();
