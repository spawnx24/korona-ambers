const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(400);
 await pg.evaluate(()=>{setupPlayers.forEach((p,i)=>p.ch=i); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 await pg.evaluate(()=>{const p=S.players[0]; Object.assign(p,{s:0,u:5,m:5,z:5,items:[],cards:[]}); S.drawn=[146]; S.res=null; S.banner=null; S.turn=0; placeOn(p,CELL_IX["Джунгли"]); ensureCardRes(); window._r=Math.random; Math.random=()=>0.1; commit()});
 await pg.waitForTimeout(300); await pg.click('.resbox .cardfx button:has-text("Бросить кубик")'); await pg.waitForTimeout(300);
 const btns=await pg.$$eval('button',bs=>bs.filter(b=>b.offsetParent).map(b=>b.textContent).filter(t=>/Отдать|лошад/.test(t)));
 console.log(btns, await pg.evaluate(()=>[...document.querySelectorAll('.resbox')].map(e=>e.innerText.slice(-300)))); if(btns.length){ await pg.click('button:has-text("Отдать 1 ПМ")'); await pg.waitForTimeout(300) }
 console.log(await pg.evaluate(()=>{const p=S.players[0]; return [p.s,p.u,p.m, S.res&&S.res.hpay, S.res&&S.res.lines.map(l=>l.t).slice(-4), S.drawn]}), errs); await b.close()})();
