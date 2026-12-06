const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1400,height:860}});
 pg.on('pageerror',e=>console.log('ERR',e.message,e.stack)); pg.on('console',m=>console.log('C',m.text()));
 await pg.goto('http://localhost:8765/play.html'); await pg.waitForTimeout(800);
 await pg.click('text=Бросок на ход'); await pg.waitForTimeout(600);
 await b.close();
})();
