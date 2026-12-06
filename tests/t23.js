const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.click('text=Начать партию'); await pg.waitForTimeout(1500); await pg.screenshot({path:'car1.png'});
 await pg.waitForTimeout(2600); await pg.screenshot({path:'car2.png'});
 for(let i=0;i<4;i++){ if(await pg.locator('.fxov').count()) await pg.locator('.fxov').first().click(); await pg.waitForTimeout(4200) }
 console.log('started', await pg.evaluate(()=>!!S&&S.players.map(p=>CHARS[p.ch].n)));
 await pg.evaluate(()=>{finishRes&&0; S.res=null; endTurn()}); await pg.waitForTimeout(500); await pg.screenshot({path:'banner.png'});
 await pg.waitForTimeout(2500);
 const ev=f=>pg.evaluate(f);
 // 117 at bank
 await ev(()=>{const p=cur(); p.cards=[117,68]; p.g=3; console.log(1); const st=questStops(p); window._st=[...st].map(c=>CELLS[c][0]); const c=CELL_IX["Банк"]; placeOn(p,c); startRes(S.turn,c); commit()});
 console.log('stops',await ev(()=>window._st));
 await pg.click('button:has-text("№117")'); await pg.waitForTimeout(200);
 console.log('117',await ev(()=>[cur().g,cur().cards]));
 await ev(()=>{finishRes(true); const p=cur(); const c=CELL_IX["Тараканьи бега"]; placeOn(p,c); startRes(S.turn,c); commit()});
 await pg.click('button:has-text("№68")'); await pg.waitForTimeout(200);
 for(let i=0;i<3;i++){ const bt=pg.locator('.resbox button:has-text("Поставить 5 талеров")'); if(await bt.count()&&await bt.isEnabled()) await bt.click(); await pg.waitForTimeout(150) }
 await pg.screenshot({path:'roach.png'});
 console.log('68',await ev(()=>[cur().g,S.res.lines.map(l=>l.t).join(' | ')]));
 await ev(()=>{finishRes(true); const p=cur(); p.g=20; const c=CELL_IX["Магшоп"]; placeOn(p,c); startRes(S.turn,c); commit()});
 await pg.waitForTimeout(200); await pg.screenshot({path:'shop2.png'});
 // death
 await ev(()=>{finishRes(true); const p=cur(); const c=CELL_IX["Банк"]; placeOn(p,c); startRes(S.turn,c); p.z=0; S.res.dead=1; commit()});
 await pg.click('button:has-text("Крутить карусель")'); await pg.waitForTimeout(1500); await pg.screenshot({path:'car3.png'});
 console.log('dead',await ev(()=>[CHARS[cur().ch].n,S.deadCh]));
 console.log(errs); await b.close()})();
