const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 await pg.evaluate(()=>{const p=S.players[0]; p.items=[6]; p.s=0;p.u=4;p.m=4; const c=CELL_IX["Перевал"]; placeOn(p,c); startRes(0,c); S.res.track.pos=4; applyEff(PASS[4][1]); commit()});
 await pg.waitForTimeout(300); await pg.screenshot({path:'comp.png'});
 await pg.click('button:has-text("Отдать ПМ")'); await pg.waitForTimeout(300);
 console.log(await pg.evaluate(()=>{const p=S.players[0];return [p.s,p.u,p.m,!!S.res,S.res&&S.res.lines.map(l=>l.t).join(' | ')]}));
 console.log('trackvisible', await pg.locator('.resbox button:has-text("Бросить кубик")').count());
 // only one alternative: auto
 console.log(await pg.evaluate(()=>{const p=S.players[0]; p.s=0;p.u=0;p.m=3; const o=[]; addStat(p,"s",-2,o); return [o.join(','),p.m,(S.comp||[]).length]}));
 console.log(errs); await b.close()})();
