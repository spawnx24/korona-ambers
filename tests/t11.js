const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:800}});
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 for(let t=0;t<30;t++){
 await pg.evaluate(()=>{const p=S.players[0]; Object.assign(p,{s:7,u:7,m:7,o:7,z:5,g:30,cards:[],items:[7,6],a:"neutral"}); S.drawn=[183]; S.res=null; S.cst={}; placeOn(p,CELL_IX["Лицей"]); ensureCardRes(); commit()});
 for(let k=0;k<12;k++){ const left=await pg.evaluate(()=>S.drawn.includes(183)||(S.res&&S.res.lastCard)); if(!left)break;
  const btns=pg.locator('.resbox .cardfx button:enabled, .cardresult button:enabled'); const n=await btns.count();
  if(!n){ console.log('STUCK', await pg.evaluate(()=>JSON.stringify({st:S.cst,drawn:S.drawn,lc:S.res&&S.res.lastCard,lines:S.res&&S.res.lines.map(l=>l.t)}))); await pg.screenshot({path:'stuck.png'}); process.exit(0)}
  await btns.nth((k+1)%n).click(); await pg.waitForTimeout(20);} }
 console.log('ok'); await b.close()})();
