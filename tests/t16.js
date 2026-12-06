const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 const r=await pg.evaluate(()=>{const p=S.players[0]; const o=[];
  const T=(items,e)=>{p.items=items.slice(); p.s=5; S.res={p:0,cell:p.cell,lines:[],notes:[],rolls:[]}; applyEff(e); return `${JSON.stringify(e)} items ${items}→${p.items} s=${p.s} | ${S.res.lines.map(l=>l.t).join(' ')}`};
  o.push(T([3,6],{loseAmulet:1})); o.push(T([6],{loseAmulet:1})); o.push(T([3,20,6],{allAmulets:1})); o.push(T([9],{provisions:1})); o.push(T([6],{provisions:1}));
  S.res=null; return o.join('\n')});
 console.log(r);
 await pg.evaluate(()=>{const p=S.players[0]; p.items=[6,3]; const c=CELL_IX["Перевал"]; placeOn(p,c); startRes(0,c); S.res.track.pos=2; commit()});
 await pg.waitForTimeout(200);
 // force sector 3
 await pg.evaluate(()=>{const r=S.res; r.track.pos=3; applyEff(PASS[3][1]); commit()}); await pg.waitForTimeout(200);
 console.log('picker', await pg.locator('.resbox .thumbs img').count(), 'rollDisabled', await pg.locator('.resbox button:has-text("Бросить кубик")').isDisabled());
 await pg.locator('.resbox .thumbs img').first().click(); await pg.waitForTimeout(200);
 console.log('after', await pg.evaluate(()=>S.players[0].items), await pg.locator('.resbox button:has-text("Бросить кубик")').isDisabled());
 console.log(errs); await b.close()})();
