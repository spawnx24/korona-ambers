const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 console.log(await pg.evaluate(()=>{const p=S.players[0]; p.cards=[167]; p.m=1; p.z=4; const r=[];
   for(let i=0;i<6;i++){ endTurn(); r.push(`${S.turn}:${p.m}/${p.z}`) }
   placeOn(p,CELL_IX["Зачарованная деревня"]); S.turn=0; startRes(0,CELL_IX["Зачарованная деревня"]); r.push("cards "+p.cards+" o "+p.o); return r.join(" ")}));
 console.log(errs); await b.close()})();
