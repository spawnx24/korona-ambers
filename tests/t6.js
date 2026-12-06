const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1400,height:1000}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.stack));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.selectOption('#pch0','4'); await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 await pg.evaluate(()=>{const p=S.players[0]; p.s=14; p.o=5; p.items.push(38,19,33); commit()});
 await pg.waitForTimeout(300);
 const sec=pg.locator('aside .sec').nth(2); await sec.screenshot({path:'test/st.png'});
 console.log(errs); await b.close();
})();
