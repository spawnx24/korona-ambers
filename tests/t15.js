const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 await pg.screenshot({path:'av1.png'});
 const names=await pg.evaluate(()=>{ const out=[]; for(let i=0;i<CHARS.length;i++){ S.players[0].ch=i; } return CHARS.map(c=>c.n)});
 // avatar grid of all chars
 await pg.evaluate(()=>{const d=document.createElement('div');d.id='avg';d.style.cssText='position:fixed;inset:0;z-index:999;background:#111;display:flex;flex-wrap:wrap;gap:10px;padding:10px';
  CHARS.forEach(c=>{const s=document.createElement('span');s.className='ava';Object.assign(s.style,avatarStyle(c.c,(CHINFO[c.n]||{av:[.2,.15]}).av),{width:'80px',height:'80px','--pc':'#888'});d.append(s)});document.body.append(d)});
 await pg.screenshot({path:'av2.png',clip:{x:0,y:0,width:1000,height:200}});
 console.log(errs); await b.close()})();
