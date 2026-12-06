const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1400,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.stack)); pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(600);
 await pg.fill('#pname0','Иван'); await pg.fill('#pname1','Петя');
 await pg.selectOption('#pch0','18'); await pg.selectOption('#pch1','8');
 await pg.click('text=Начать партию'); await pg.waitForTimeout(1200);
 await pg.screenshot({path:'test/r0.png'});
 // iterate several turns automatically
 for(let t=0;t<14;t++){
   await pg.click('button:has-text("Бросок на ход")'); await pg.waitForTimeout(150);
   const n=await pg.locator('.target').count();
   if(n) await pg.locator('.target').nth(t%n).click();
   await pg.waitForTimeout(250);
   if(t===0) await pg.screenshot({path:'test/r1.png'});
   for(let k=0;k<12;k++){
     if(!(await pg.locator('.resbox').count())) break;
     const roll=pg.locator('.resbox button:has-text("Бросить")').first();
     if(await roll.count() && await roll.isEnabled()){ await roll.click(); await pg.waitForTimeout(120); continue }
     const sb=pg.locator('.resbox .cardbox button:has-text("В сброс")').first();
     if(await sb.count()){ await sb.click(); await pg.waitForTimeout(120); continue }
     const ch=pg.locator('.resbox button:has-text("Выбрать эту"), .resbox button:has-text("Взять 1 карту"), .resbox button:has-text("Начать заново")').first();
     if(await ch.count()){ await ch.click(); await pg.waitForTimeout(120); continue }
     const fee=pg.locator('.resbox button:has-text("Потерять")').first();
     if(await fee.count()){ await fee.click(); await pg.waitForTimeout(120); continue }
     const done=pg.locator('.resbox button:has-text("Готово"), .resbox button:has-text("Ничего не делать")').last();
     if(await done.count() && await done.isEnabled()){ if(t===2) await pg.screenshot({path:'test/r2.png'}); await done.click(); await pg.waitForTimeout(120); continue }
     await pg.screenshot({path:'test/stuck'+t+'.png'}); console.log('stuck at',t, await pg.locator('.resbox h2').textContent()); break;
   }
   await pg.locator('button:has-text("Закончить ход")').click(); await pg.waitForTimeout(150);
 }
 const logs=await pg.locator('.log div').allTextContents(); console.log(logs.slice(0,30).join('\n'));
 console.log('errors',errs); await b.close();
})();
