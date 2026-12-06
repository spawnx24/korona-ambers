const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{setupPlayers.forEach((p,i)=>p.ch=i+5); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(500);
 const ev=f=>pg.evaluate(f);
 const reset=c=>pg.evaluate(c=>{const p=cur(); p.cards=[]; p.timers={}; p.named={}; p.items=[]; p.u=5; p.ccw=0; S.storm=null; S.move=null; S.tstate={}; placeOn(p,CELL_IX[c]); commit()},c);
 // named dragon
 await reset("Кладбище"); await ev(()=>{const p=cur(); p.cards=[11]; p.named={11:2}; commit()});
 await pg.waitForTimeout(200); await pg.locator('aside.side .sec').first().screenshot({path:'named.png'});
 await pg.click('.namedbox button:has-text("7")');
 console.log('named', await ev(()=>[S.move.roll, Object.keys(S.move.t).length, cur().named[11]]));
 // card 5: next names
 await reset("Кладбище"); await ev(()=>{cur().cards=[5]; cur().timers={5:2}; commit()});
 console.log('dice btn', await pg.locator('button:has-text("Бросок на ход")').count(), await pg.locator('.namedbox').innerText());
 await pg.click('.namedbox button:has-text("3")');
 console.log('5', await ev(()=>Object.keys(S.move.t).map(c=>CELLS[c][0]+"("+CELLS[c][1]+")")));
 // 39 even
 await reset("Кладбище"); await ev(()=>{cur().cards=[39]; cur().timers={39:3}; const r=Math.random; Math.random=()=>0.1; rollMove(); Math.random=r});
 console.log('39 odd', await ev(()=>[!!S.move, S.tstate.moved]));
 // storm
 await reset("Кладбище"); await ev(()=>{S.storm={w:"m",until:S.round+3}; rollMove()});
 console.log('storm', await ev(()=>Object.keys(S.move.t).map(c=>CELLS[c][0])));
 // sleep 116
 await reset("Салун"); await ev(()=>{cur().cards=[116]; const r=Math.random; Math.random=()=>0.5; rollMove(); Math.random=r});
 console.log('sleep', await ev(()=>[S.move.roll,Object.keys(S.move.t).map(c=>CELLS[c][0])]));
 // ring 171
 await reset("Кладбище"); await ev(()=>{const p=cur(); startRes(S.turn,p.cell); S.drawn=[171]; cardDo(171,{ring:6,disc:1})});
 console.log('171', await ev(()=>S.res.go));
 await ev(()=>{S.res=null;S.drawn=[]});
 // impat ccw
 await reset("Кладбище"); await ev(()=>{const p=cur(); p.u=0; p.ccw=1; rollMove()});
 console.log('ccw', await ev(()=>[S.move.roll,Object.keys(S.move.t).map(c=>CELLS[c][0])]));
 console.log(errs); await b.close()})();
