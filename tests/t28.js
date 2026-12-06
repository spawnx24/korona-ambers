const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{setupPlayers.forEach((p,i)=>p.ch=i+5); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{const p=cur(); p.s=12; p.m=3; p.g=40; const c=CELL_IX["Обменный пункт (восток)"]; placeOn(p,c); startRes(S.turn,c); commit()});
 await pg.waitForTimeout(200);
 for(let i=0;i<3;i++){ console.log(await pg.locator('.resbox button').allTextContents()); const bt=pg.locator('.resbox button:has-text("Купить 1ПС")'); if(await bt.count()&&await bt.isEnabled()) await bt.click(); await pg.waitForTimeout(150); console.log(await pg.evaluate(()=>[cur().s,cur().g,!!S.res])) }
 await pg.screenshot({path:'exch.png'});
 console.log(errs); await b.close()})();
