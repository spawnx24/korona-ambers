const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 const census=()=>pg.evaluate(()=>{const all=[...S.deck,...S.discard,...cardsInPlay()]; const c={}; all.forEach(i=>c[i]=(c[i]||0)+1); const d=Object.keys(c).filter(k=>c[k]>1); return {n:all.length,uniq:Object.keys(c).length,dup:d,deck:S.deck.length,disc:S.discard.length}});
 const bad=[]; let reshuf=0;
 for(let t=0;t<40;t++){
   await pg.evaluate(()=>{ S.players.forEach(p=>{p.z=Math.max(p.z,3); p.out=false; p.b=1; if(p.cell==null)p.cell=0}); S.tstate={}; S.res=null; S.comp=[]; rollMove(); const ks=Object.keys(S.move?S.move.t:{}); if(ks.length) moveTo(+ks[Math.floor(Math.random()*ks.length)]); });
   for(let k=0;k<12;k++){
     if(!(await pg.locator('.resbox').count())) break;
     const btns=pg.locator('.resbox button:enabled');
     const n=await btns.count(); if(!n) break;
     await btns.nth(Math.floor(Math.random()*n)).click({timeout:500}).catch(()=>{}); await pg.waitForTimeout(15);
   }
   await pg.evaluate(()=>{ if(S.res){S.res=null;S.drawn=[]} S.comp=[]; closeModal(); endTurn() });
   const c=await census(); if(t%10==0) console.log(t,JSON.stringify(c)); if(c.dup.length||c.uniq<190) bad.push([t,c]); 
 }
 console.log('final',await census(), await pg.evaluate(()=>S.log?S.log.filter(l=>/перемешан/.test(l.t||l)).length:0));
 console.log('bad',JSON.stringify(bad.slice(0,5)));
 console.log(errs.slice(0,5)); await b.close()})();
