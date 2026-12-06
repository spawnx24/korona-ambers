const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:800}});
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 await pg.screenshot({path:'s1.png',clip:{x:930,y:110,width:370,height:260}});
 await pg.evaluate(()=>{S.tstate={moved:1};commit()}); await pg.waitForTimeout(300);
 await pg.screenshot({path:'s2.png',clip:{x:930,y:110,width:370,height:260}}); await b.close()})();
