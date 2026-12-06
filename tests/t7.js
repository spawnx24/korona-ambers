const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1400,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.stack)); pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 if(errs.length){console.log(errs[0]);process.exit(1)} await pg.evaluate(()=>{setupPlayers.forEach((p,i)=>p.ch=i); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(800);
 const ids=await pg.evaluate(()=>Object.keys(CF).map(Number));
 const stuck=[], summary=[];
 for(const id of ids){ for(let rep=0;rep<3;rep++){
   await pg.evaluate(([id,rep])=>{const p=S.players[0]; Object.assign(p,{s:7,u:7,m:7,o:7,z:5,g:30,cards:[],items:[7,6],a:["good","neutral","evil"][rep]}); S.drawn=[id]; S.comp=[]; S.onBoard=[]; S.res=null; S.cst={}; S.turn=0; placeOn(p,CELL_IX[["Джунгли","Лицей","Кладбище"][rep]]); ensureCardRes(); commit()},[id,rep]);
   let k=0;
   for(;k<12;k++){
     const left=await pg.evaluate(id=>S.drawn.includes(id)||(S.res&&S.res.lastCard),id);
     if(!left) break;
     const btns=pg.locator('.resbox .cardfx button:enabled, .cardresult button:enabled, .modal button:has-text("Отдать ")');
     const n=await btns.count();
     if(!n){ stuck.push(id+':'+rep); break }
     await btns.nth((k+rep)%n).click(); await pg.waitForTimeout(20);
     if(await pg.evaluate(()=>S.res&&S.res.dead)) break;
   }
   if(k===12) stuck.push(id+':loop');
   const lines=await pg.evaluate(()=>S.res?S.res.lines.map(l=>l.t).join(' | '):'(no res)');
   if(rep===0) summary.push(id+': '+lines.slice(0,220));
 }}
 console.log(summary.join('\n')); console.log('stuck',stuck); console.log('errors',errs.slice(0,5));
 await b.close();
})();
