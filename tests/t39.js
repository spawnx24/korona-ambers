const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{setupPlayers.length=0; setupPlayers.push({name:"А",ch:0},{name:"Б",ch:15}); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(500);
 const ev=(f,a)=>pg.evaluate(f,a);
 const setup=(cards,pre)=>ev(([cards,pre])=>{ S.res=null; const p=cur(); p.u=5; p.cards=[]; p.timers={}; p.named={}; for(const c of pre){ S.deck=S.deck.filter(x=>x!==c); p.cards.push(c); if(CF[c].timer) p.timers[c]=CF[c].timer; if(CF[c].named) p.named[c]=CF[c].named.n } const c=CELL_IX["Прерия"]; placeOn(p,c); S.res={p:0,cell:c,lines:[],notes:[],rolls:[{}],used:1,stage:"cards",cardsInstead:1,chain:1}; S.deck=S.deck.filter(x=>!cards.includes(x)); S.drawn=cards.slice(); commit() },[cards,pre]);

 const btns=async()=>(await pg.locator('.cardfx button').evaluateAll(a=>a.map(x=>(x.disabled?"[x] ":"[ ] ")+x.textContent))).join(' || ');
 for(const pre of [24]){ for(let k=0;k<3;k++){ await setup([156],[pre]); await ev(k=>{S.cst={}; window.__v=[1,3,5][k]; const o=d6; window.d6=()=>{const v=window.__v; window.__v=Math.ceil(Math.random()*6); return v}},k); await ev(()=>{cur().o=10; placeOn(cur(),CELL_IX["Лицей"]); commit()}); const B=await btns(); const bt=pg.locator('.cardfx button:has-text("🃏")');
   if(!await bt.count()){ console.log(pre,"NO BTN",B); break }
   await bt.first().click(); await pg.waitForTimeout(100); console.log(pre, await ev(()=>[S.res.lines.slice(-3).map(l=>l.t).join(" / "), cur().cards.join(","), S.drawn.join(","), S.cst&&S.cst[156]&&S.cst[156].dbl])); } }
 await setup([9],[51]); console.log("magic limit:", await btns());
 console.log(errs); await b.close()})();
