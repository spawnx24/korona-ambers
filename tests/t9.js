const {chromium}=require('playwright');
(async()=>{
 for(const [w,hgt,name] of [[1300,800,'d'],[390,800,'m']]){
 const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:w,height:hgt}});
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 await pg.evaluate(()=>{const p=S.players[0]; p.items=[7]; p.cards=[]; S.drawn=[27,32]; S.res=null; placeOn(p,CELL_IX["Джунгли"]); startRes(0,CELL_IX["Джунгли"]); S.drawn=[27,32]; S.cst={27:{roll:2}}; S.res.lines.push({t:"Карта №27: 🎲 2: Питон не нападает: можешь на него охотиться.",cls:"roll"}); commit()});
 await pg.waitForTimeout(400); await pg.screenshot({path:'p_'+name+'.png'});
 await b.close();}
})();
