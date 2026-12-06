const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1400,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.stack)); pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.evaluate(()=>{setupPlayers.forEach((p,i)=>p.ch=i); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 const N=await pg.evaluate(()=>CELLS.length);
 const stuck=[];
 for(let c=0;c<N;c++){
   await pg.evaluate(c=>{const p=S.players[0]; Object.assign(p,{s:12,u:12,m:12,o:12,z:6,g:60,cards:[5,6],items:[7,1]}); S.drawn=[]; S.res=null; S.turn=0; placeOn(p,c); startRes(0,c); commit()},c);
   for(let k=0;k<40;k++){
     if(!(await pg.locator('.resbox').count())) break;
     const btns=pg.locator('.resbox .resctrl button:enabled, .resbox .cardfx button:enabled, .cardresult button:enabled, .modal button:has-text("Отдать ")');
     const n=await btns.count();
     const done=pg.locator('.resbox .row button:has-text("Готово"), .resbox .row button:has-text("Ничего не делать")').first();
     if(await done.count() && await done.isEnabled() && (k>8 || n===0)){ await done.click(); continue }
     if(n){ await btns.nth(k%n).click(); await pg.waitForTimeout(30); continue }
     const imgs=pg.locator('.resbox .thumbs img'); if(await imgs.count()){ await imgs.first().click(); continue }
     stuck.push(await pg.evaluate(()=>S.res&&CELLS[S.res.cell][0])); await pg.evaluate(()=>{S.res=null;commit()}); break;
   }
   if(await pg.locator('.resbox').count()){ stuck.push('open:'+await pg.evaluate(()=>S.res&&CELLS[S.res.cell][0])); await pg.evaluate(()=>{S.res=null;S.drawn=[];commit()}) }
 }
 console.log('stuck',stuck); console.log('errors',errs.slice(0,5));
 const st=await pg.evaluate(()=>S.players[0]); console.log(JSON.stringify(st).slice(0,300));
 await b.close();
})();
