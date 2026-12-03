const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
new vm.Script(read('app.js'));
const result=vm.runInNewContext(['cards.js','engine.js','art.js'].map(read).join('\n')+`
(function(){
 let failures=[],matches=0,turns=0;
 const factions=Object.keys(FACTIONS).filter(f=>f!=='N');
 if(CARDS.length!==128||new Set(CARDS.map(c=>c.id)).size!==128)failures.push('Card count or duplicate ID');
 for(let c of CARDS){let art=cardArt(c);if(!art.startsWith('<svg')||!art.endsWith('</svg>'))failures.push('Missing art: '+c.id);}
 let seed=1447;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
 let f=factions[i],h=factions[j],g=new WildGame(f,f+'-L'+(j%4+1),h,h+'-L'+(i%4+1),{random,ai:true});
 if(g.p.some(p=>p.deck.length+p.hand.length!==30||p.hand.length!==10))failures.push('Starter deck '+f+h);
 let n=0;
 while(!g.finished&&n++<180){if(g.turn===1)g.aiStep();else{let p=g.p[0];if(p.hand.length&&random()>.13)g.play(0,p.hand[Math.floor(random()*p.hand.length)].uid);else if(!p.leaderUsed)g.leader(0);else g.pass(0);}}
 if(!g.finished)failures.push('Unfinished '+f+h);
 matches++;turns+=n;
 }
 return {cards:CARDS.length,illustrations:CARDS.length,matches,turns,failures};
})()
`);
console.log(result);
assert.equal(result.failures.length,0,'Smoke tests failed');
