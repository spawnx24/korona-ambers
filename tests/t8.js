const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 await pg.evaluate(()=>{const p=S.players[0]; p.items=[6,5]; p.cards=[15]; S.drawn=[28,32]; S.res=null; placeOn(p,CELL_IX["Джунгли"]); ensureCardRes(); commit()});
 await pg.waitForTimeout(400); await pg.screenshot({path:'c1.png'});
 await pg.click('.cardfx button >> nth=0'); await pg.waitForTimeout(300); await pg.screenshot({path:'c2.png'});
 await b.close();
})();
