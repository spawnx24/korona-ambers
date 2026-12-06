const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage();
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('http://localhost:8765/play.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(500);
 await pg.click('text=Начать партию'); await pg.waitForTimeout(500);
 console.log(await pg.evaluate(()=>{ S.discard=S.deck.splice(1); S.players[0].cards=[S.discard[0]];
   const before=[...S.deck]; const got=takeFromDeck(3); return {before:before.slice(0,3),got,deck:S.deck.length,disc:S.discard.length,dupInDeck:S.deck.length!==new Set(S.deck).size, handInDeck:S.deck.includes(S.players[0].cards[0])} }));
 console.log(errs); await b.close()})();
