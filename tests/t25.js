const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{setupPlayers.forEach((p,i)=>p.ch=i); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{const p=cur(); p.s=6;p.m=2; const c=CELL_IX["Храм Бааля"]; placeOn(p,c); startRes(S.turn,c); commit()});
 await pg.waitForTimeout(200);
 console.log(await pg.evaluate(()=>[cur().s,cur().m,JSON.stringify(S.res.track)]));
 console.log(await pg.locator('.resbox button').allTextContents());
 await pg.screenshot({path:'baal2.png'});
 // go to sector 8 then 1 via roll
 await pg.click('button:has-text("Не менять")');
 await pg.evaluate(()=>{S.res.track.pos=6; const r=Math.random; Math.random=()=>2.5/6; window._r=r; commit()});
 await pg.click('button:has-text("Бросить кубик")');
 await pg.evaluate(()=>{Math.random=window._r});
 console.log(await pg.evaluate(()=>[JSON.stringify(S.res.track),cur().s,cur().m]));
 console.log(await pg.locator('.resbox button').allTextContents());
 console.log(errs); await b.close()})();
