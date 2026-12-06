const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{ const store={"games/main":null}; const subs=[];
  const docRef=p=>({set:async v=>{throw {code:"invalid_argument",message:"no"}}, onSnapshot:(cb)=>{const f=()=>cb({exists:!!store[p],data:store[p]}); subs.push(f); setTimeout(f,10); return ()=>{}}});
  const col=p=>({add:async v=>{throw {code:"invalid_argument"}}, orderBy(){return this}, limit(){return this}, onSnapshot:(cb)=>{setTimeout(()=>cb({docs:[]}),10); return ()=>{}}});
  window.claude={use:async n=>n==="db"?{doc:docRef,collection:col}:n==="user"?{can:async()=>null,id:async()=>"u9",me:async()=>({name:"Друг"})}:null} });
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{setupPlayers.length=0; setupPlayers.push({name:"А",ch:0},{name:"Б",ch:1}); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(600);
 console.log('chip', await pg.locator('header .chip').textContent());
 console.log('note', await pg.locator('.accessnote').first().textContent());
 const dis=await pg.locator('button:has-text("Бросок на ход")').isDisabled(); console.log('roll disabled', dis);
 await pg.click('button:has-text("Бросок на ход")'); await pg.waitForTimeout(300); console.log('move', await pg.evaluate(()=>!!S.move||!!(S.tstate&&S.tstate.moved)));
 await pg.click('[aria-label="Меню"]'); await pg.click('text=Перейти за общий стол'); await pg.waitForTimeout(400);
 console.log('shared', await pg.evaluate(()=>[MODE,!!S]), await pg.locator('.accessnote, .setup p').allTextContents());
 await pg.click('text=Начать партию').catch(()=>{}); await pg.waitForTimeout(400);
 console.log('shared after', await pg.evaluate(()=>[online.canWrite,!!online.ref]), await pg.locator('header .chip').textContent().catch(()=>''));
 const btn=pg.locator('.accessnote button:has-text("Играть свою партию")'); if(await btn.count()){ await btn.first().click(); await pg.waitForTimeout(300); console.log('back', await pg.evaluate(()=>[MODE,!!S,canAct()])) }
 console.log(errs); await b.close()})();
