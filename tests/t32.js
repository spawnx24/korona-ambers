const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{setupPlayers.length=0; setupPlayers.push({name:"А",ch:0},{name:"Б",ch:15}); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(500);
 const ev=(f,a)=>pg.evaluate(f,a);
 const take=n=>`(()=>{const i=S.supply.indexOf(${n}); if(i>=0) S.supply.splice(i,1); cur().items.push(${n})})()`;
 // 1: loss -> chainmail
 const fid=await ev(()=>Object.keys(CF).map(Number).find(i=>CTYPE[i]==="undead"&&CF[i].o.some(o=>o.fight&&!o.w)));
 console.log('card',fid);
 await ev(([fid,t])=>{ S.onBoard=[]; const p=cur(); p.o=10; p.m=1; p.s=1; p.u=1; eval(t); eval(t.replace('27','57')); const c=CELL_IX["Кладбище"]; placeOn(p,c); S.res={p:0,cell:c,lines:[],notes:[],rolls:[{}],used:1,stage:"cards",cardsInstead:1,chain:1}; S.deck=S.deck.filter(x=>x!==fid); S.drawn=[fid]; commit() },[fid,take(27)]);
 await pg.waitForTimeout(300);
 console.log('itm buttons', await pg.locator('button.itm').allTextContents());
 await ev(()=>{window._r=Math.random; Math.random=()=>0.0}); 
 const fb=pg.locator('.cardfx button.gold').first(); console.log('fight', await fb.textContent()); 
 await ev(()=>{Math.random=()=>0.0}); // both 1 -> lose since opp stronger
 await fb.click(); await pg.waitForTimeout(200);
 console.log('save', await pg.locator('.pickbox').allTextContents());
 await pg.locator('button:has-text("Кольчуга")').first().click(); await ev(()=>{Math.random=window._r});
 console.log('after', await ev(()=>[S.drawn.join(), S.res.lines.slice(-3).map(l=>l.t).join(' | '), S.onBoard.map(c=>c.id).join()]));
 await pg.screenshot({path:'t32a.png'});
 // 2: side actions + bill + contraband + bottle + book
 console.log(await ev(([a,b2,c2])=>{ const p=cur(); S.res=null; S.drawn=[]; eval(a); eval(b2); eval(c2); p.z=3; commit(); return p.items.map(i=>ITEMS[i].n).join() },[take(9),take(25),take(42)]));
 await pg.waitForTimeout(200); console.log('side', await pg.locator('.itemacts button').allTextContents());
 await pg.locator('.itemacts button:has-text("Тюк")').click(); await pg.locator('.itemacts button:has-text("Амулет №6")').click();
 console.log(await ev(()=>[cur().z, JSON.stringify(cur().iu), cur().items.map(i=>ITEMS[i].n).join()]));
 console.log('book', await ev(()=>{ const p=cur(); bookTick(p); bookTick(p); bookTick(p); return [p.u, JSON.stringify(p.acc)] }));
 // bill
 console.log('bill', await ev(()=>{ const p=cur(); const c=CELL_IX["Ростовщик"]; placeOn(p,c); startRes(0,c); commit(); return 1 }));
 await pg.waitForTimeout(200); console.log(await pg.locator('.resctrl button').allTextContents());
 await pg.locator('button:has-text("Вексель: занять 10")').click();
 console.log(await ev(()=>[cur().g,cur().debt,cur().bill]));
 await pg.locator('button:has-text("Вернуть долг")').click().catch(e=>console.log('no repay btn (optDone)'));
 console.log(await ev(()=>[cur().g,cur().debt,cur().bill,S.bank]));
 // contraband
 await ev(()=>{ S.res=null; const p=cur(); p.items=[]; const c=CELL_IX["Контрабандисты"]; placeOn(p,c); startRes(0,c); commit() }); await pg.waitForTimeout(200);
 console.log('smug', await pg.locator('.resctrl .shop button').allTextContents());
 await pg.locator('button:has-text("📦 Салун")').click(); console.log(await ev(()=>[cur().items.join(), S.mafia, [...questStops(cur())].map(c=>CELLS[c][0]).join()]));
 // bottle at inn
 await ev(()=>{ S.res=null; const p=cur(); p.items=[]; const c=CELL_IX["Постоялый двор"]; placeOn(p,c); startRes(0,c); window._r=Math.random; Math.random=()=>0.0; rollTable(FIELDS["Постоялый двор"].roll); Math.random=window._r; commit() });
 console.log('bottle', await ev(()=>S.res.lines.map(l=>l.t).join(' | ')));
 await pg.screenshot({path:'t32b.png'});
 console.log(errs); await b.close()})();
