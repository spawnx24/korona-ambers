const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{setupPlayers.length=0; setupPlayers.push({name:"А",ch:0},{name:"Б",ch:15}); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(500);
 const ev=(f,a)=>pg.evaluate(f,a);
 const setup=(cards,pre)=>ev(([cards,pre])=>{ S.res=null; const p=cur(); p.u=5; p.cards=[]; p.timers={}; p.named={}; for(const c of pre){ S.deck=S.deck.filter(x=>x!==c); p.cards.push(c); if(CF[c].timer) p.timers[c]=CF[c].timer; if(CF[c].named) p.named[c]=CF[c].named.n } const c=CELL_IX["Прерия"]; placeOn(p,c); S.res={p:0,cell:c,lines:[],notes:[],rolls:[{}],used:1,stage:"cards",cardsInstead:1,chain:1}; S.deck=S.deck.filter(x=>!cards.includes(x)); S.drawn=cards.slice(); commit() },[cards,pre]);

 const btns=async()=>(await pg.locator('.cardfx button').evaluateAll(a=>a.map(x=>(x.disabled?"[x] ":"[ ] ")+x.textContent))).join(' || ');
 // swap
 await ev(()=>{S.res=null; S.drawn=[]; const p=cur(); p.cards=[163]; p.s=3;p.u=4;p.m=5; commit()});
 await pg.click('button:has-text("№163")'); console.log("swap", await ev(()=>[cur().s,cur().u,cur().m,S.round]));
 await ev(()=>{S.tstate={moved:1}; commit()}); await pg.click('text=Закончить ход →'); await ev(()=>{S.res=null;S.tstate={moved:1};commit()}); await pg.click('text=Закончить ход →'); await ev(()=>{S.res=null;commit()});
 console.log("restored", await ev(()=>[P(0).s,P(0).u,P(0).m,S.round,S.turn]));
 // sorcery pass
 await setup([156],[142]); console.log("pass:", await btns());
 await pg.click('button:has-text("Колдовство: передать")'); console.log(await ev(()=>[S.drawn,P(1).passed]));
 await ev(()=>{S.res=null; S.drawn=[]; S.tstate={moved:1}; commit()}); await pg.click('text=Закончить ход →'); await pg.waitForTimeout(100);
 console.log("next res:", await ev(()=>[S.turn,S.drawn,S.res&&S.res.lines.map(l=>l.t).join("/")]));
 // reflect
 await ev(()=>{S.res=null;S.drawn=[];S.turn=0;commit()}); await ev(()=>{P(1).cards=[138]}); await setup([156],[194]); await pg.click('button:has-text("Колдовство: передать")'); console.log("reflect:", await ev(()=>[S.drawn,P(1).cards,S.res.lines.slice(-1)[0].t]));
 // staff
 await setup([156],[165]); await ev(()=>{cur().o=8; commit()}); await pg.click('button:has-text("посох")'); console.log("staff:", await ev(()=>[S.drawn,S.res.lines.slice(-1)[0].t]));
 // invis
 await setup([156],[]); await ev(()=>{cur().invis=2; commit()}); console.log("invis:", await btns());
 // paralysis
 await ev(()=>{S.res=null;S.drawn=[];S.tstate={}; const p=cur(); p.cards=[59]; p.para={id:59,need:9}; commit()}); await pg.click('button:has-text("Бросок на ход")'); console.log("para:", await ev(()=>[!!cur().para,S.tstate.moved,S.log.slice(-1)[0].x]));
 // double
 await ev(()=>{S.res=null;S.drawn=[];S.tstate={moved:1}; const p=cur(); p.para=null; p.cards=[72]; p.dbl72=1; commit()}); await pg.click('text=Закончить ход →'); console.log("dbl:", await ev(()=>[S.drawn,!!S.res,S.turn]));
 // raven
 await ev(()=>{S.res=null;S.drawn=[]; const p=cur(); p.cards=[145]; placeOn(p,CELL_IX["Эпицентр"]); const o=[]; CFX.raven(p,o); const mid=[cur().cards.slice(),S.onBoard.filter(c=>c.raven).length]; placeOn(p,CELL_IX["Салун"]); return mid }).then(m=>console.log("raven mid",m)); console.log("raven:", await ev(()=>[cur().cards, CELLS[CELL_IX["Салун"]][1]]));
 console.log(errs); await b.close()})();
