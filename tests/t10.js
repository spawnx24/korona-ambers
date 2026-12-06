const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:800}});
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 await pg.evaluate(()=>{const p=S.players[0]; p.items=[6]; p.o=3; S.res=null; placeOn(p,CELL_IX["Джунгли"]); startRes(0,CELL_IX["Джунгли"]); S.discard.push(...S.drawn); S.drawn=[28,32]; commit()});
 await pg.waitForTimeout(300); await pg.click('.cardfx button >> nth=0'); await pg.waitForTimeout(300); await pg.screenshot({path:'r1.png'}); await b.close()})();
