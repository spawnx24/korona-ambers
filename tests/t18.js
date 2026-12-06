const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 const ev=f=>pg.evaluate(f);
 // shop
 await ev(()=>{const p=S.players[0]; p.g=30; p.items=[]; p.cards=[4]; const c=CELL_IX["Оружейная лавка"]; placeOn(p,c); startRes(0,c); commit()});
 await pg.waitForTimeout(300); await pg.screenshot({path:'shop.png'});
 await pg.click('.shopitem:has-text("Кольт") button'); await pg.waitForTimeout(200);
 await pg.click('.shopitem:has-text("Шлем") button'); await pg.waitForTimeout(200);
 console.log('shop',await ev(()=>{const p=S.players[0];return [p.g,p.items.map(i=>ITEMS[i].n),p.cards]}));
 await ev(()=>{finishRes(true);commit()});
 // zagot
 await ev(()=>{const p=S.players[0]; p.g=0; p.cards=[7,28,187,1]; const c=CELL_IX["Заготконтора"]; placeOn(p,c); startRes(0,c); commit()});
 await pg.waitForTimeout(300);
 await pg.click('.zitem:has(img[alt="№28"])'); await pg.waitForTimeout(200); await pg.screenshot({path:'zagot.png'});
 await pg.click('button:has-text("Сдать (1)")'); await pg.waitForTimeout(200);
 console.log('zagot',await ev(()=>{const p=S.players[0];return [p.g,p.cards]}));
 await ev(()=>{finishRes(true);commit()});
 // quests: card 1 + 187 at Baal
 await ev(()=>{const p=S.players[0]; p.s=7;p.cards=[1,187]; p.qprog={}; const o=[]; addStat(p,"s",5,o); window._cap=[p.s,o.join()]; commit()});
 await pg.waitForTimeout(300); await pg.screenshot({path:'quest.png'});
 console.log('cap',await ev(()=>window._cap));
 await ev(()=>{const p=S.players[0]; const c=CELL_IX["Храм Бааля"]; placeOn(p,c); startRes(0,c); commit()});
 await pg.waitForTimeout(300); await pg.screenshot({path:'baal.png'});
 console.log('baal',await ev(()=>{const p=S.players[0];return [p.o,p.cards,JSON.stringify(p.qprog),S.res.lines.map(l=>l.t).join(' | ')]}));
 // friend instead
 await ev(()=>{finishRes(true); const p=S.players[0]; p.cards=[145]; commit(); });
 console.log('friends', await ev(()=>{const p=S.players[0]; return fightCalc(189,CF[189].o[0])}));
 // thief honest check
 console.log('need', await ev(()=>{const p=S.players[0]; return [p.name,chInfo(p).hon,JSON.stringify(cardNeed(p,"honest")),JSON.stringify(cardNeed(p,"dishonest"))]}));
 console.log(errs); await b.close()})();
