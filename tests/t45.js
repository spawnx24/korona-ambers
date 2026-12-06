const {chromium}=require('playwright');
const FILE=process.argv[2]||'play.html', R=+(process.argv[3]||25);
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.addInitScript(()=>{window.BOT_DELAY=10; Math.random=(()=>{let x=12345;return()=>{x=(x*1103515245+12345)%2147483648;return x/2147483648}})()});
 await pg.goto('http://localhost:8765/'+FILE); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(400);
 await pg.evaluate(()=>{setupPlayers.length=0; [3,7,12,15].forEach(c=>setupPlayers.push({name:"",ch:c,bot:true})); window.playFx=()=>{}}); await pg.click('text=Начать партию'); await pg.waitForTimeout(300);
 let last=0,stall=0;
 for(let i=0;i<900;i++){ await pg.waitForTimeout(300); const st=await pg.evaluate(()=>({r:S.round,l:S.rev}));
   if(st.l===last){ if(++stall>=10){ console.log("STALL",st, await pg.evaluate(()=>S.log.slice(-3).map(l=>l.x).join(" || "))); break } } else stall=0; last=st.l; if(st.r>R) break }
 console.log(await pg.evaluate(()=>({round:S.round, players:S.players.map(p=>`${p.s}/${p.u}/${p.m} z${p.z} o${p.o} g${p.g} it${p.items.length} b${p.b} out${!!p.out} skip${p.skip||0} legion${!!p.legion} jail${!!p.jail} cell${CELLS[p.cell][0]}`), sum:S.players.reduce((a,p)=>a+p.s+p.u+p.m+p.o,0), think:S.log.filter(l=>/думает/.test(l.x)).length})));
 console.log(errs.slice(0,4)); await b.close()})();
