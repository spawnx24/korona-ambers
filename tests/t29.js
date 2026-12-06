const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{setupPlayers.length=0; setupPlayers.push({name:"А",ch:4},{name:"Б",ch:16},{name:"В",ch:11}); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(500);
 const ev=(f,a)=>pg.evaluate(f,a);
 // skip: card 16 roll 1
 console.log('skip', await ev(()=>{const p=cur(); startRes(0,p.cell); S.drawn=[16]; const r=Math.random; Math.random=()=>0; cardRoll(16,CF[16].o[0].roll); Math.random=r; S.res=null; S.drawn=[]; const seq=[]; for(let i=0;i<4;i++){ endTurn(); seq.push(cur().name) } return [seq.join(","), P(0).skip]}));
 // woman 141 (Фея = P1)
 console.log('141', await ev(()=>{S.turn=1; const p=cur(); startRes(1,p.cell); S.drawn=[141]; const o=CF[141].o[0]; cardDo(141,o.e); const sk=p.skip; S.res=null;S.drawn=[]; return [p.name,sk]}));
 // exchange: buy s to 14 then m
 console.log('exch', await ev(()=>{S.turn=0; const p=cur(); p.s=14; p.g=30; const c=CELL_IX["Обменный пункт (запад)"]; placeOn(p,c); startRes(0,c); commit(); return 1}));
 console.log(await pg.locator('.resbox button').evaluateAll(a=>a.map(x=>x.textContent+(x.disabled?"[off]":""))));
 await pg.click('.resbox button:has-text("Купить 1ПМ")'); await pg.click('.resbox button:has-text("Купить 1ПУ")');
 console.log(await ev(()=>[cur().s,cur().u,cur().m,cur().g]));
 await ev(()=>{finishRes(true)});
 // hussar pre-fight button on enemy card 28 
 await ev(()=>{const p=cur(); startRes(0,p.cell); S.drawn=[28]; commit()}); await pg.waitForTimeout(200);
 console.log('btns', await pg.locator('.resbox button.chab').allTextContents());
 await ev(()=>{S.res=null;S.drawn=[];});
 // mercenary loses by 1
 console.log('merc', await ev(()=>{S.turn=2; const p=cur(); p.s=5; p.items=[]; p.cards=[]; startRes(2,CELL_IX["Саванна"]); S.drawn=[28]; const o=CF[28].o.find(x=>x.fight); const seq=[1,3]; let i=0; const r=Math.random; window.fightCalcOrig=fightCalc; Math.random=()=>{const v=[0,0.99][i++%2]; return v}; cardFight(28,o); Math.random=r; return [p.z,S.res.lines.slice(-3).map(l=>l.t).join(" | ")]}));
 // fairy vs beast
 console.log('fairy', await ev(()=>{S.res=null;S.drawn=[]; S.turn=1; const p=cur(); placeOn(p,CELL_IX["Саванна"]); startRes(1,p.cell); return JSON.stringify(fightCalc(32,CF[32].o.find(x=>x.fight)||{fight:1}))}));
 // proval pass
 console.log('proval', await ev(()=>{S.res=null; S.turn=0; const p=cur(); p.s=p.u=p.m=p.o=5; placeOn(p,CELL_IX["Магшоп"]); S.tstate={}; S.move=null; const r=Math.random; Math.random=()=>0.99; rollMove(); Math.random=r; return Object.entries(S.move.t).map(([c,l])=>CELLS[c][0]+":"+l).join(", ")}));
 console.log(errs); await b.close()})();
