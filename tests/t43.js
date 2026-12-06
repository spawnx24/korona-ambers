const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.addInitScript(()=>{window.BOT_DELAY=15});
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(400);
 console.log("chk:", await pg.locator('.botchk').count());
 await pg.evaluate(()=>{setupPlayers.length=0; setupPlayers.push({name:"",ch:3,bot:true},{name:"",ch:7,bot:true},{name:"",ch:12,bot:true},{name:"",ch:15,bot:true}); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForFunction(()=>document.querySelector("header.top"),null,{timeout:5000}).catch(async()=>console.log('nogame',await pg.locator('body').innerText().then(t=>t.slice(0,300))));
 let last=0, stall=0;
 for(let i=0;i<500;i++){ await pg.waitForTimeout(500); const st=await pg.evaluate(()=>({r:S.round,t:S.turn,l:S.rev,res:!!S.res,alive:S.players.filter(p=>!p.out).length}));
   if(st.l===last){ stall++; if(stall>=6){ console.log("STALL", JSON.stringify(st), await pg.evaluate(()=>S.log.slice(-4).map(l=>l.x).join(" || ")), await pg.locator('.resbox button').evaluateAll(a=>a.map(x=>(x.disabled?"[x]":"")+x.textContent).join(" | ")).catch(()=>"")); break } } else stall=0; last=st.l;
   if(st.r>=15||st.alive===0) break; }
 console.log(await pg.evaluate(()=>({round:S.round, players:S.players.map(p=>`${p.name} ${p.s}/${p.u}/${p.m} z${p.z} o${p.o} g${p.g} b${p.b} out${!!p.out}`), confused:S.log.filter(l=>/запутался/.test(l.x)).map(l=>l.x)})));
 console.log(errs.slice(0,5)); await b.close()})();
