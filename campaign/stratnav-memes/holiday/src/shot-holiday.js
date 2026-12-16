const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/'+(process.argv[2]||'memes.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);
for(const el of await p.$$('section.s')){const n=await el.getAttribute('data-name');await el.screenshot({path:__dirname+'/../holiday/'+n+'.jpg',type:'jpeg',quality:92});}
await b.close();})();
