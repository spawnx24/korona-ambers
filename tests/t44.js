const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{window.BOT_DELAY=100});
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(400);
 await pg.evaluate(()=>{setupPlayers.length=0; setupPlayers.push({name:"Иван",ch:3}); window.playFx=()=>{}; renderSetup()});
 await pg.click('text=+ Добавить компьютер 🤖'); await pg.evaluate(()=>{setupPlayers[1].ch=7});
 await pg.click('text=Начать партию'); await pg.waitForTimeout(500);
 console.log(await pg.evaluate(()=>S.players.map(p=>p.name+":"+!!p.bot)));
 // side toggle needs confirm
 await pg.evaluate(()=>{ui.sel=0;render()}); await pg.click('text=🤖 Пусть за этого путника ходит компьютер'); console.log("ask:", await pg.locator('text=Точно?').count(), await pg.evaluate(()=>P(0).bot));
 await pg.click('button:has-text("Да")'); console.log("ivan bot:", await pg.evaluate(()=>P(0).bot));
 await pg.waitForTimeout(1500);
 await pg.locator('header button:has-text("Компьютер: стоп")').dispatchEvent('pointerdown'); const r1=await pg.evaluate(()=>S.rev); await pg.waitForTimeout(1500); const r2=await pg.evaluate(()=>S.rev); console.log("paused:", r1===r2, await pg.locator('header button:has-text("продолжить")').count());
 await pg.evaluate(()=>{ui.sel=0;render()}); await pg.locator('button:has-text("Забрать путника у компьютера")').dispatchEvent('pointerdown'); console.log("ivan back:", await pg.evaluate(()=>P(0).bot));
 await pg.locator('header button:has-text("продолжить")').dispatchEvent('pointerdown');
 // now play: wait until Ivan's turn and check no auto moves for 3s
 for(let i=0;i<40;i++){ await pg.waitForTimeout(300); if(await pg.evaluate(()=>S.turn===0&&!S.res&&!(S.tstate&&S.tstate.moved))) break }
 const a=await pg.evaluate(()=>S.rev); await pg.waitForTimeout(3000); console.log("human idle:", a===await pg.evaluate(()=>S.rev), await pg.evaluate(()=>S.turn));
 console.log(errs); await b.close()})();
