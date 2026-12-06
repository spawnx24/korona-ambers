const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{setupPlayers.forEach((p,i)=>p.ch=i); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{const p=cur(); p.cards=[187,167,5]; p.timers={5:2}; p.s=8; commit()});
 await pg.waitForTimeout(200); await pg.locator('aside.side .sec').nth(1).screenshot({path:'eff.png'});
 console.log(errs); await b.close()})();
