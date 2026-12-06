const {chromium}=require('playwright');
(async()=>{for(const [w,n] of [[1300,'d'],[390,'m']]){const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:w,height:800}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.click('text=Начать партию'); await pg.waitForTimeout(800); await pg.screenshot({path:'h_'+n+'.png'}); console.log(errs); await b.close()}})();
