const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{setupPlayers.length=0; setupPlayers.push({name:"А",ch:0},{name:"Б",ch:15}); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(500);
 const ev=(f,a)=>pg.evaluate(f,a);
 const setup=(cards,pre)=>ev(([cards,pre])=>{ S.res=null; const p=cur(); p.u=5; p.cards=[]; p.timers={}; p.named={}; for(const c of pre){ S.deck=S.deck.filter(x=>x!==c); p.cards.push(c); if(CF[c].timer) p.timers[c]=CF[c].timer; if(CF[c].named) p.named[c]=CF[c].named.n } const c=CELL_IX["Прерия"]; placeOn(p,c); S.res={p:0,cell:c,lines:[],notes:[],rolls:[{}],used:1,stage:"cards",cardsInstead:1,chain:1}; S.deck=S.deck.filter(x=>!cards.includes(x)); S.drawn=cards.slice(); commit() },[cards,pre]);
 const btns=async()=>(await pg.locator('.cardfx button').evaluateAll(a=>a.map(x=>(x.disabled?"[x] ":"[ ] ")+x.textContent))).join(' || ');
 await setup([5],[]); console.log("free:",await btns());
 await setup([5],[116]); console.log("quest:",await btns());
 await pg.locator('.cardfx button:has-text("В середину")').click(); console.log(await ev(()=>[S.res.lines.slice(-1)[0].t, S.deck.includes(5)]));
 await setup([11],[39]); console.log("timer:",await btns());
 await ev(()=>{cur().u=0}); await setup([171],[]); await ev(()=>{cur().u=0; commit()}); console.log("u0:",await btns());
 await setup([],[58]); await ev(()=>{S.res=null;commit()}); console.log("eff:",await ev(()=>[...document.querySelectorAll('.effects .eff')].map(e=>e.textContent).join(' | ')), await pg.locator('.thumbs img.busy').count());
 // 181 choice
 await setup([],[181]); await ev(()=>{ drawFor(2); commit() }); console.log("181:",await ev(()=>[S.res.choose, S.res.chooseRest]));
 await pg.locator('button:has-text("Выбрать эту")').first().click(); console.log(await ev(()=>[S.res.choose, S.drawn]));
 await pg.locator('button:has-text("Выбрать эту")').first().click(); console.log(await ev(()=>[S.res.choose, S.drawn]));
 // bug button in res modal keeps res
 await pg.locator('button:has-text("🐞 Ошибка?")').click(); await pg.waitForTimeout(200); await pg.screenshot({path:'test/t36.png'});
 console.log("bug overlay:", await pg.locator('.bugov').count(), "res still:", await pg.locator('.resbox').count());
 await pg.locator('.bugov button:has-text("Отмена")').click(); console.log("after cancel:", await pg.locator('.bugov').count(), await pg.locator('.resbox').count());
 await ev(()=>{S.res=null;commit()}); await ev(()=>showCombat()); console.log("combat bug btn:", await pg.locator('button:has-text("Были ошибки в логике игры")').count());
 console.log(errs); await b.close()})();
