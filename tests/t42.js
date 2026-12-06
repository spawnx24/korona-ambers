const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{setupPlayers.length=0; setupPlayers.push({name:"А",ch:0},{name:"Б",ch:15}); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(500);
 const ev=(f,a)=>pg.evaluate(f,a);
 const setup=(cards,pre)=>ev(([cards,pre])=>{ S.res=null; const p=cur(); p.u=5; p.cards=[]; p.timers={}; p.named={}; for(const c of pre){ S.deck=S.deck.filter(x=>x!==c); p.cards.push(c); if(CF[c].timer) p.timers[c]=CF[c].timer; if(CF[c].named) p.named[c]=CF[c].named.n } const c=CELL_IX["Прерия"]; placeOn(p,c); S.res={p:0,cell:c,lines:[],notes:[],rolls:[{}],used:1,stage:"cards",cardsInstead:1,chain:1}; S.deck=S.deck.filter(x=>!cards.includes(x)); S.drawn=cards.slice(); commit() },[cards,pre]);

 const btns=async()=>(await pg.locator('.cardfx button').evaluateAll(a=>a.map(x=>(x.disabled?"[x] ":"[ ] ")+x.textContent))).join(' || ');
 // witch: force win roll 1
 await setup([109],[]); await ev(()=>{ S.cst={109:{fight:"win"}}; const o=d6; window.d6=()=>1; cardRoll(109,CF[109].o[1].roll); window.d6=o; commit() });
 console.log("witch:", await ev(()=>[S.res.pick&&S.res.pick.cells.length, S.drawn]), await pg.locator('.minimap .mdot').count());
 await pg.locator('.pickbox button.btn.small.gold, .row button.btn.small.gold').first().click().catch(e=>console.log("nopick")); console.log("witch2:", await ev(()=>[S.drawn, S.onBoard.filter(c=>c.id===109).map(c=>CELLS[c.cell][0])]));
 // troll lose/win loot
 await setup([31],[]); await ev(()=>{ cur().g=25; CUR_CARD=31; cardDo(31,CF[31].o[0].lose); commit() }); console.log("troll:", await ev(()=>[cur().g, S.loot[31]]));
 await setup([31],[]); await ev(()=>{ cur().g=0; cardDo(31,CF[31].o[0].win); commit() }); console.log("troll win:", await ev(()=>[cur().g, S.loot&&S.loot[31]]));
 // tax
 await ev(()=>{S.res=null;S.drawn=[]; const p=cur(); p.cards=[80]; p.g=12; commit()}); console.log("tax eff:", await ev(()=>[...document.querySelectorAll('.effects .eff')].map(e=>e.textContent).join("|")));
 await pg.click('text=🧾 Заплатить налог'); console.log("tax:", await ev(()=>[cur().g,cur().cards]));
 // detective
 await ev(()=>{const p=cur(); p.cards=[154]; p.g=3; S.tstate={}; commit()}); await pg.click('text=🕵 Детектив'); console.log("det:", await ev(()=>[cur().g]), await pg.locator('.modal img.big').count()); await ev(()=>closeModal());
 // captive
 await ev(()=>{const p=cur(); p.cards=[]; p.captive=1; S.tstate={}; placeOn(p,CELL_IX["Эпицентр"]); commit()}); await pg.click('button:has-text("Бросок на ход")'); console.log("captive:", await ev(()=>[cur().captive, !!S.res, S.log.slice(-1)[0].x]));
 // redeem
 await ev(()=>{S.res=null;S.drawn=[]; const p=cur(); p.captive=0; p.cards=[7,147]; placeOn(p,CELL_IX["Постоялый двор"]); startRes(S.turn,p.cell); commit()}); console.log("redeem:", await pg.locator('.shop button').evaluateAll(a=>a.map(x=>x.textContent).join(" | ")));
 // chekist + pioneer
 await ev(()=>{S.res=null;S.drawn=[]; cur().cards=[25]}); await setup([43],[25]); await ev(()=>{ const o=CF[43].o[0]; cardDo(43,Object.assign({},o.e,{take:0,disc:0,leave:0})); console.log(JSON.stringify(fightCalc(43,o))); window.__fc=fightCalc(43,o) }); console.log("chekist:", await ev(()=>[window.__fc.opp, cur().cards]));
 console.log(errs); await b.close()})();
