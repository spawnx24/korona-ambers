const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(400);
 await pg.evaluate(()=>{setupPlayers.forEach((p,i)=>p.ch=i); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 const r=await pg.evaluate(()=>{ const out={}; const p=cur(); S.res=null;
  // cat: move from Салун to Ранчо (cw) then cat -> must go ccw
  placeOn(p,CELL_IX["Салун"]); S.tstate={}; S.move={p:S.turn,t:{[CELL_IX["Ранчо"]]:"2"}}; moveTo(CELL_IX["Ранчо"]); out.lastDir=p.lastDir;
  S.res=null; S.tstate={}; p.cat=1; rollMove(); out.catT=Object.keys(S.move.t).map(c=>CELLS[c][0]+":"+S.move.t[c]); out.roll=S.move.roll; S.move=null;
  out.exW=EXCH_W.map(o=>o.l).filter(l=>/Купить/.test(l)); out.exE=EXCH_E.map(o=>o.l).filter(l=>/Купить/.test(l));
  // manual battle locked
  placeOn(p,CELL_IX["Ведьмин луг"]); S.res=null; showCombat(); out.combat=document.querySelector('.modal, dialog, .ov')?.innerText.slice(0,400); 
  return out });
 console.log(JSON.stringify(r,null,1)); console.log(errs); await b.close()})();
