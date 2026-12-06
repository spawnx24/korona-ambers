const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1400,height:860}});
 const errs=[]; pg.on('pageerror',e=>console.log('ERR',e.stack)); pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(600);
 await pg.fill('#pname0','Иван'); await pg.fill('#pname1','Петя');
 await pg.selectOption('#pch0','0'); await pg.selectOption('#pch1','8');
 await pg.click('text=Начать партию'); await pg.waitForTimeout(1500);
 await pg.click('button:has-text("Бросок на ход")'); await pg.waitForTimeout(600);
 await pg.screenshot({path:'test/m1.png'});
 const n=await pg.locator('.target').count(); console.log('targets',n);
 await pg.locator('.target').first().click(); await pg.waitForTimeout(500);
 await pg.screenshot({path:'test/m2.png'});
 await pg.click('text=Закончить ход →'); await pg.click('button:has-text("Бросок на ход")'); await pg.waitForTimeout(400);
 console.log(await pg.locator('.log div').first().textContent());
 await pg.click('text=Переставить на любое поле'); await pg.waitForTimeout(400);
 await pg.screenshot({path:'test/m3.png'});
 console.log('errors',errs); await b.close();
})();
