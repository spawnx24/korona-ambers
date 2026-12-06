const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{setupPlayers.length=0; setupPlayers.push({name:"Гус",ch:4},{name:"Зв",ch:5},{name:"Глад",ch:2},{name:"Кор",ch:8},{name:"Гоб",ch:3},{name:"Сл",ch:15},{name:"Ино",ch:7}); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(500);
 const ev=(f,a)=>pg.evaluate(f,a);
 console.log('items', await ev(()=>S.players.map(p=>p.name+":"+p.items.map(i=>ITEMS[i].n).join("/")).join(" ")));
 // hussar with Глад and Зв on same cell
 await ev(()=>{const c=P(0).cell; placeOn(P(1),c); placeOn(P(2),c); commit()}); await pg.waitForTimeout(200);
 console.log('pre', await pg.locator('button.chab').allTextContents());
 await pg.click('button:has-text("Гусарская рулетка: Глад")'); await pg.waitForTimeout(200);
 console.log('after', await pg.locator('button.chab').allTextContents(), await ev(()=>[P(0).z,P(2).z,S.log.slice(-1)[0].x]));
 // star peek
 await ev(()=>{S.turn=1; S.tstate={}; commit()}); await pg.waitForTimeout(200);
 await pg.click('button:has-text("Звездочёт: посмотреть")'); await pg.waitForTimeout(200);
 console.log('peek', await pg.locator('#modalRoot img').count(), await ev(()=>P(1).g)); await ev(()=>closeModal());
 // queen hex pick
 await ev(()=>{S.turn=3; const p=cur(); startRes(3,p.cell); S.drawn=[28]; ensureCardRes(); const r=Math.random; Math.random=()=>0.99; preFight(28,"hex"); Math.random=r}); await pg.waitForTimeout(200);
 const n=await pg.locator('.pickbox .row button').count(); console.log('hex cells', n, await pg.locator('.mdot').count());
 await pg.locator('.pickbox .row button').first().click(); await pg.waitForTimeout(200);
 console.log('hexdone', await ev(()=>[S.res&&S.res.pick, S.drawn.join(), JSON.stringify(S.onBoard.slice(-1))]));
 await ev(()=>{S.res=null;S.drawn=[]});
 // tracker roll 3
 console.log('tracker', await ev(()=>{S.turn=5; S.tstate={}; S.move=null; const r=Math.random; Math.random=()=>0.4; rollMove(); Math.random=r; return Object.entries(S.move.t).map(([c,l])=>CELLS[c][0]+":"+l).join(", ")}));
 await ev(()=>{S.move=null});
 // goblin shop
 await ev(()=>{S.onBoard=[]; S.turn=4; const p=cur(); const c=CELL_IX["Магшоп"]; placeOn(p,c); startRes(4,c); commit()}); await pg.waitForTimeout(200);
 console.log('gob', await pg.locator('button:has-text("Украсть")').count()); await ev(()=>{const r=Math.random; Math.random=()=>0.99; window._r=r}); await pg.locator('button:has-text("Украсть")').first().click(); await ev(()=>{Math.random=window._r}); console.log('stole', await ev(()=>[cur().items.map(i=>ITEMS[i].n).join(),cur().stolen]), await pg.locator('button:has-text("Украсть")').evaluateAll(a=>a.filter(x=>!x.disabled).length));
 await pg.screenshot({path:'test/t30.png'});
 // fight notes
 await ev(()=>{S.res=null; S.turn=6; const p=cur(); startRes(6,p.cell); S.drawn=[28]; commit()}); await pg.waitForTimeout(200);
 console.log('notes', await pg.locator('.fnotes').allTextContents());
 console.log(errs); await b.close()})();
