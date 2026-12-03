/* Wild Realms playtest engine. No DOM dependencies. */
const ROWS=["front","middle","back"];
const shuffle=(a,r=Math.random)=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
class WildGame {
 constructor(f1,l1,f2,l2,{random=Math.random,choose=null,ai=false}={}){
  this.random=random;this.chooser=choose;this.ai=ai;this.uid=0;this.log=[];this.round=1;this.turn=0;this.finished=false;this.weather={};this.miasma=[];this.p=[];
  this.p=[this.player(f1,l1),this.player(f2,l2)];this.p.forEach((p,i)=>this.draw(i,10));this.say("Round 1 begins.");
 }
 player(f,l){const units=CARDS.filter(c=>c.f===f&&ROWS.includes(c.row)),effects=CARDS.filter(c=>c.f===f&&c.row==="effect"),neutral=CARDS.filter(c=>c.f==="N");
 const extra=units.filter(c=>c.level<=2).sort((a,b)=>(/SWARM|BOND/.test(b.rules)?1:0)-(/SWARM|BOND/.test(a.rules)?1:0)).slice(0,6);
 return {f,leader:CATALOG[l],deck:shuffle([...units,...effects,...neutral,...extra],this.random).map(c=>this.instance(c)),hand:[],grave:[],board:{front:[],middle:[],back:[]},wins:0,passed:false,leaderUsed:false,freeze:false,lockedRows:new Set(),veil:false,cancel:false,traps:[]};}
 instance(c){return {c,uid:++this.uid,power:c.power,guard:false,weatherproof:/WEATHERPROOF/.test(c.rules)&&["LW-2","LW-12","LF-8","LS-2","LG-8","LM-5","LC-5"].includes(c.id),poison:false,growth:c.id==="LG-1"?4:c.id==="LC-2"?3:0,grown:0,locked:false,anchored:c.id==="LM-8",floor:c.id==="LF-12"?6:0,hidden:false,ambush:null,returned:false,reborn:false};}
 say(s){this.log.push(s);if(this.log.length>100)this.log.shift();}
 all(i){return ROWS.flatMap(r=>this.p[i].board[r]);}
 row(i,u){return ROWS.find(r=>this.p[i].board[r].includes(u));}
 owner(u){return this.all(0).includes(u)?0:this.all(1).includes(u)?1:null;}
 scoreUnit(i,u){if(u.hidden)return 0;let r=this.row(i,u);if(this.weather[r]&&!u.weatherproof)return 1;let bond=["LW-5","LF-1","LC-6"].includes(u.c.id)?this.p[i].board[r].filter(v=>v!==u&&v.c.id===u.c.id&&!v.hidden).length:0;return Math.max(0,u.power+bond);}
 scoreRow(i,r){return this.p[i].board[r].reduce((s,u)=>s+this.scoreUnit(i,u),0);}
 score(i){return ROWS.reduce((s,r)=>s+this.scoreRow(i,r),0);}
 draw(i,n=1,filter=null){let p=this.p[i],out=[];while(n--){let k=filter?p.deck.findIndex(filter):0;if(k<0||!p.deck.length)break;let u=p.deck.splice(k,1)[0];p.hand.push(u);out.push(u);}return out;}
 pick(i,label,a,rank=null){if(!a.length)return null;if(a.length===1)return a[0];if(this.chooser&&!(this.ai&&i===1)){let v=this.chooser(i,label,a);if(a.includes(v))return v;}return rank?a.slice().sort((x,y)=>rank(y)-rank(x))[0]:a[0];}
 rand(a){return a.length?a[Math.floor(this.random()*a.length)]:null;}
 targetable(i,u){let o=this.owner(u);return !u.hidden&&!(o!==null&&o!==i&&((u.c.id==="LC-10"&&u.power===u.c.power)));}
 enemies(i,r=null,special=false){let o=1-i;return (r?this.p[o].board[r]:this.all(o)).filter(u=>this.targetable(i,u)&&!(special&&this.p[o].veil&&u.c.level>=3));}
 allies(i,r=null){return (r?this.p[i].board[r]:this.all(i)).filter(u=>!u.hidden);}
 ally(i,label="Choose an ally",a=this.allies(i)){return this.pick(i,label,a,u=>u.power);}
 enemy(i,label="Choose an enemy",a=this.enemies(i)){return this.pick(i,label,a,u=>u.power);}
 chooseRow(i,label="Choose a row",rank=null){return this.pick(i,label,ROWS,rank);}
 boost(u,n){if(u&&!u.locked)u.power+=n;}
 poison(u){if(u)u.poison=true;}
 remove(i,u){let p=this.p[i],r=this.row(i,u);if(!r)return; p.board[r].splice(p.board[r].indexOf(u),1);if(u.c.id==="LM-6"&&!u.reborn){u.reborn=true;u.power=Math.max(1,u.c.power-2);u.poison=false;u.locked=false;u.guard=false;p.board[r].push(u);this.say("Phoenix Herald rises again.");return;}p.grave.push(u);this.say(u.c.name+" is destroyed.");}
 harm(u,n,source=null){if(!u||n<=0)return false;let i=this.owner(u);if(i===null)return false;if(u.guard){u.guard=false;return false;}let old=u.power;u.power=Math.max(u.floor,u.power-n);let damaged=u.power<old;if(u.power<=0)this.remove(i,u);if(damaged&&u.c.id==="LG-2"&&source&&this.owner(source)===1-i&&source!==u)this.harm(source,1);return damaged;}
 hex(u){if(u)this.harm(u,Math.max(0,u.power-1));}
 move(i,u,r,by=i){if(!u||!r||this.p[i].freeze||u.locked||u.anchored&&by!==i||u.fixed||this.p[i].lockedRows.has(this.row(i,u)))return false;let from=this.row(i,u);if(!from||from===r)return false;this.p[i].board[from].splice(this.p[i].board[from].indexOf(u),1);this.p[i].board[r].push(u);return true;}
 discard(i,u){let p=this.p[i];if(!u)return;let k=p.hand.indexOf(u);if(k>=0){p.hand.splice(k,1);p.grave.push(u);}}
 scout(i,bonus=false){let d=this.draw(i)[0];let u=this.pick(i,"Discard a card",this.p[i].hand,x=>-x.c.power);this.discard(i,u);if(bonus&&d&&d!==u&&ROWS.includes(d.c.row))d.power+=1;}
 oracle(i,play=false){let p=this.p[i],top=p.deck.slice(0,3);let a=play?top.filter(u=>ROWS.includes(u.c.row)):top;let u=this.pick(i,play?"Play one of the top cards":"Draw one of the top cards",a,x=>x.c.power);if(u){p.deck.splice(p.deck.indexOf(u),1);if(play)this.deploy(i,u,u.c.row);else p.hand.push(u);}let remaining=top.filter(v=>v!==u&&p.deck.includes(v));if(remaining.length>1){let first=this.pick(i,"Put which card on top?",remaining,x=>x.c.power);p.deck.splice(p.deck.indexOf(first),1);p.deck.unshift(first);}}
 resurrect(i,test,penalty=0,r=null){let p=this.p[i],u=this.pick(i,"Choose a unit to resurrect",p.grave.filter(x=>ROWS.includes(x.c.row)&&test(x)),x=>x.c.power);if(!u)return null;p.grave.splice(p.grave.indexOf(u),1);let fresh=this.instance(u.c);fresh.reborn=u.reborn;fresh.returned=u.returned;fresh.power=Math.max(1,u.c.power+penalty);this.deploy(i,fresh,r||u.c.row,{quiet:true});return fresh;}
 fromDeck(i,test,r=null,hidden=false){let p=this.p[i],u=this.pick(i,"Choose a unit from deck",p.deck.filter(x=>ROWS.includes(x.c.row)&&test(x)),x=>x.c.power);if(!u)return null;p.deck.splice(p.deck.indexOf(u),1);this.deploy(i,u,r||u.c.row,{forceHidden:hidden});return u;}
 swarm(i,u,r){let p=this.p[i],copies=p.deck.filter(v=>v.c.id===u.c.id);for(const v of copies){p.deck.splice(p.deck.indexOf(v),1);this.deploy(i,v,r,{quiet:true});}}
 returnHand(i,u){let p=this.p[i],r=this.row(i,u);if(!r)return;p.board[r].splice(p.board[r].indexOf(u),1);let v=this.instance(u.c);v.returned=u.returned;v.reborn=u.reborn;p.hand.push(v);return v;}
 reveal(i,u,enemy){u.hidden=false;let a=u.ambush;u.ambush=null;this.say(u.c.name+" springs an ambush.");if(a==="hex")this.hex(enemy);else if(a==="2")this.harm(enemy,2,u);else if(a==="3")this.harm(enemy,3,u);else if(a==="leader")this.ability(i,u);}
 deploy(i,u,r,{quiet=false,forceHidden=false}={}){
 let p=this.p[i],opp=this.p[1-i];let amb={"LW-8":"2","LF-10":"3","LS-3":"hex","LM-7":"2","LC-1":"2"}[u.c.id];
 if(!quiet&&(amb||forceHidden)){u.hidden=true;u.ambush=amb||"leader";}
 p.board[r].push(u);this.say((u.hidden?"A hidden unit":u.c.name)+" enters "+r+".");
 for(let v of opp.board[r].slice())if(v.hidden&&this.owner(u)===i)this.reveal(1-i,v,u);
 let trap=opp.traps.indexOf(r);if(trap>=0){opp.traps.splice(trap,1);let victim=this.rand(p.board[r].filter(v=>v.c.level<=2));if(victim)this.remove(i,victim);}
 if(this.owner(u)!==i)return;
 if(!quiet&&!u.hidden)this.ability(i,u);
 if(u.growth)for(let v of this.allies(i))if(v.c.id==="LG-7"&&v!==u)this.boost(u,1);
 }
 ability(i,u){let p=this.p[i],o=1-i,r=this.row(i,u),a=()=>this.allies(i),e=()=>this.enemies(i),er=()=>this.enemies(i,r),ally=()=>this.ally(i),enemy=()=>this.enemy(i),onrow=()=>this.enemy(i,"Choose enemy on this row",er()),res=(test,pen=0,row=null)=>this.resurrect(i,test,pen,row),mob=()=>{let dest=this.pick(i,"Move this unit?",[r,...ROWS.filter(x=>x!==r)],x=>x===r?0:1);if(this.move(i,u,dest))this.boost(u,1);};
 switch(u.c.id){
 case "LW-1":case "LS-4":case "LG-4":case "LM-4":this.swarm(i,u,r);break;
 case "LW-4":case "LF-6":case "LM-2":this.scout(i);break;
 case "LW-6":case "LM-9":this.allies(i,r).filter(v=>v!==u).forEach(v=>this.boost(v,1));break;
 case "LW-7":case "LS-7":mob();break;
 case "LW-9":this.allies(i,r).filter(v=>v.c.level===1).forEach(v=>this.boost(v,1));break;
 case "LW-10":res(v=>v.c.level===1,-1,r);break;
 case "LW-11":{let v=enemy();if(v){let dest=this.pick(i,"Move enemy to row",ROWS.filter(x=>x!==this.row(o,v)),x=>this.scoreRow(o,x));this.move(o,v,dest,i);this.harm(v,1,u);}break;}
 case "LW-12":a().forEach(v=>this.boost(v,1));break;
 case "LF-2":if(p.board[r].length===1)this.boost(u,2);break;
 case "LF-3":{let v=a().sort((x,y)=>y.power-x.power)[0];if(v)v.guard=true;break;}
 case "LF-4":this.boost(this.ally(i,"Choose Fur ally",a().filter(v=>v.c.f==="LF")),2);break;
 case "LF-5":this.harm(er().sort((x,y)=>y.power-x.power)[0],2,u);break;
 case "LF-7":if(p.board.front.some(v=>v!==u&&v.c.f==="LF"))this.swarm(i,u,r);break;
 case "LF-9":if(a().some(v=>v!==u&&v.c.level>=3))this.boost(u,1);break;
 case "LF-11":res(v=>v.c.level===1&&v.c.f==="LF",-1);break;
 case "LS-1":case "LC-3":this.poison(onrow());break;
 case "LS-5":this.poison(enemy());break;
 case "LS-6":u.guard=true;break;
 case "LS-8":delete this.weather[r];this.miasma=this.miasma.filter(m=>m.row!==r);break;
 case "LS-9":this.harm(e().sort((x,y)=>y.power-x.power)[0],3,u);break;
 case "LS-10":this.oracle(i,true);break;
 case "LS-12":{let v=enemy();this.poison(v);this.poison(this.enemy(i,"Choose another enemy",e().filter(x=>x!==v)));break;}
 case "LG-3":{let v=enemy();if(v)v.locked=true;break;}
 case "LG-5":{let v=p.board[r],k=v.indexOf(u);[v[k-1],v[k+1]].filter(Boolean).forEach(x=>x.guard=true);break;}
 case "LG-6":er().slice().forEach(v=>this.harm(v,1,u));break;
 case "LG-9":res(v=>v.c.level===1&&v.c.f==="LG");break;
 case "LG-11":a().filter(v=>v!==u&&v.c.f==="LG").forEach(v=>this.boost(v,1));break;
 case "LG-12":for(let k=0;k<2;k++){let v=this.pick(i,"Recycle a level 1 unit",p.grave.filter(x=>x.c.level===1&&ROWS.includes(x.c.row)));if(!v)break;p.grave.splice(p.grave.indexOf(v),1);p.deck=shuffle([...p.deck,this.instance(v.c)],this.random);}this.draw(i);break;
 case "LM-1":this.harm(onrow(),1,u);break;
 case "LM-3":{let v=ally();if(v)v.guard=true;break;}
 case "LM-10":if(p.board[r].length<this.p[o].board[r].length)this.boost(u,2);break;
 case "LM-11":{let v=ally();if(v){v.weatherproof=true;this.boost(v,1);}break;}
 case "LM-12":{let n=0;for(let v of [...this.allies(i,r),...er()])if(v!==u&&this.harm(v,2,u))n++;this.boost(u,n);break;}
 case "LC-4":this.revealHand(o);break;
 case "LC-8":{let v=this.p[o].deck[0];if(v&&this.pick(i,"Opponent deck top: "+v.c.name,["Keep","Bottom"])==="Bottom")this.p[o].deck.push(this.p[o].deck.shift());break;}
 case "LC-9":this.hex(enemy());break;
 case "LC-11":res(v=>v.c.level===1&&v.c.f==="LC",-1,r);break;
 case "LC-12":if(this.pick(i,"Choose an effect",["Discard enemy card","Resurrect ally"],x=>x==="Resurrect ally"&&p.grave.some(v=>v.c.level>0&&v.c.level<=2)?1:0)==="Resurrect ally")res(v=>v.c.level<=2);else this.discard(o,this.rand(this.p[o].hand));break;
 }}
 revealHand(i){let v=this.rand(this.p[i].hand);if(v)this.say("Revealed: "+v.c.name);}
 effect(i,c){let p=this.p[i],o=1-i,a=()=>this.allies(i),e=()=>this.enemies(i,null,true),ar=r=>this.allies(i,r),er=r=>this.enemies(i,r,true),ally=()=>this.ally(i),enemy=()=>this.enemy(i,"Choose enemy",e()),row=(side=i)=>this.chooseRow(i,"Choose a row",r=>this.scoreRow(side,r)),res=(test,pen=0,r=null)=>this.resurrect(i,test,pen,r);
 if(this.p[o].cancel){this.p[o].cancel=false;this.draw(o);this.say("Grainy Footage cancels "+c.name+".");return;}
 this.allies(o).filter(v=>v.c.id==="LS-11").forEach(v=>this.boost(v,2));
 switch(c.id){
 case "LW-S1":{let seen=[];for(let k=0;k<3;k++){let v=this.ally(i,"Move ally",a().filter(x=>!seen.includes(x)));if(!v)break;seen.push(v);let dest=this.pick(i,"Destination",ROWS.filter(x=>x!==this.row(i,v)));if(this.move(i,v,dest))this.boost(v,1);}break;}
 case "LW-S2":{let r=row(o),v=this.enemy(i,"First target",er(r));this.harm(v,3);this.harm(this.enemy(i,"Second target",er(r).filter(x=>x!==v)),3);break;}
 case "LW-S3":res(()=>true,-2,"back");break;
 case "LW-S4":this.p[o].freeze=true;break;
 case "LF-S1":ar(row()).forEach(v=>this.boost(v,2));break;
 case "LF-S2":er("front").slice().forEach(v=>this.harm(v,1));ar("front").forEach(v=>this.boost(v,1));break;
 case "LF-S3":{let v=ally();if(v)v.floor=Math.max(v.floor,v.c.power);break;}
 case "LF-S4":this.hex(enemy());break;
 case "LS-S1":this.miasma.push({owner:i,row:row(o)});this.rowEffect();break;
 case "LS-S2":{let v=ally();if(v){v.poison=false;v.locked=false;v.power=Math.max(v.power,v.c.power);this.boost(v,2);}break;}
 case "LS-S3":e().filter(v=>v.c.level===1).forEach(v=>this.hex(v));break;
 case "LS-S4":p.traps.push(row(o));break;
 case "LG-S1":{let v=ally();if(v)v.growth=Math.max(v.growth,3);break;}
 case "LG-S2":{let r=row(o);this.p[o].lockedRows.add(r);er(r).slice().forEach(v=>this.harm(v,1));break;}
 case "LG-S3":{let v=this.pick(i,"Recycle a unit",p.grave.filter(x=>ROWS.includes(x.c.row)));if(v){p.grave.splice(p.grave.indexOf(v),1);p.deck=shuffle([...p.deck,this.instance(v.c)],this.random);}this.draw(i,2);this.discard(i,this.pick(i,"Discard a card",p.hand,x=>-x.c.power));break;}
 case "LG-S4":a().filter(v=>v.growth).forEach(v=>this.boost(v,v.power));break;
 case "LM-S1":{let max=Math.max(0,...p.grave.filter(v=>ROWS.includes(v.c.row)).map(v=>v.c.level));res(v=>v.c.level===max,-2);break;}
 case "LM-S2":{let v=enemy();if(v){this.harm(v,3);if(this.owner(v)===null)this.boost(this.rand(a()),v.c.power);}break;}
 case "LM-S3":p.veil=true;break;
 case "LM-S4":this.draw(i,2,v=>ROWS.includes(v.c.row));this.discard(i,this.pick(i,"Discard a card",p.hand,x=>-x.c.power));break;
 case "LC-S1":this.draw(i);this.draw(o);this.discard(o,this.rand(this.p[o].hand));break;
 case "LC-S2":{let v=ally();if(v){this.returnHand(i,v);this.draw(i);}break;}
 case "LC-S3":{let destroyed=false;for(let v of e().slice()){this.harm(v,1);if(this.owner(v)===null)destroyed=true;}if(destroyed)this.draw(i);break;}
 case "LC-S4":p.cancel=true;break;
 case "N-1":case "N-2":case "N-3":this.weather[{"N-1":"back","N-2":"front","N-3":"middle"}[c.id]]=true;this.rowEffect();break;
 case "N-4":ar(row()).forEach(v=>this.boost(v,v.power));break;
 case "N-5":this.weather={};this.miasma=[];break;
 case "N-6":{let v=ally();if(v){let returned=this.returnHand(i,v);let w=this.pick(i,"Play a different unit",p.hand.filter(x=>x!==returned&&ROWS.includes(x.c.row)),x=>x.c.power);if(w){p.hand.splice(p.hand.indexOf(w),1);this.deploy(i,w,w.c.row);}}break;}
 case "N-7":{let r=row();this.fromDeck(i,v=>v.c.level===1,r);break;}
 case "N-8":if(!p.hand.length)a().forEach(v=>this.boost(v,1));break;
 }}
 rowEffect(){for(let i=0;i<2;i++)this.allies(i).filter(v=>v.c.id==="LG-10").forEach(v=>this.boost(v,2));}
 leader(i){let p=this.p[i],o=1-i,a=()=>this.allies(i),e=()=>this.enemies(i),ally=()=>this.ally(i),enemy=()=>this.enemy(i),row=(side=i)=>this.chooseRow(i,"Choose a row",r=>this.scoreRow(side,r));
 if(this.finished||i!==this.turn||p.passed||p.leaderUsed)return false;p.leaderUsed=true;this.say(p.leader.name+" uses its leader ability.");
 switch(p.leader.id){
 case "LW-L1":{let v=ally();if(v&&this.move(i,v,this.pick(i,"Destination",ROWS.filter(r=>r!==this.row(i,v)))))this.boost(v,2);break;}
 case "LW-L2":this.enemies(i,row(o)).slice().forEach(v=>this.harm(v,1));break;
 case "LW-L3":this.allies(i,row()).filter(v=>v.c.level===1).forEach(v=>this.boost(v,1));break;
 case "LW-L4":this.scout(i,true);break;
 case "LF-L1":this.boost(a().sort((x,y)=>x.power-y.power)[0],3);break;
 case "LF-L2":this.fromDeck(i,v=>v.c.f==="LF"&&v.c.level===1,"front");break;
 case "LF-L3":this.resurrect(i,v=>v.c.level===1,-1,"back");break;
 case "LF-L4":{let v=ally();if(v){v.guard=true;this.boost(v,1);}break;}
 case "LS-L1":{let selected=[];for(let k=0;k<3;k++){let v=this.enemy(i,"Poison enemy",e().filter(x=>!selected.includes(x)));if(!v)break;selected.push(v);this.poison(v);}break;}
 case "LS-L2":this.harm(this.enemy(i,"Choose poisoned enemy",e().filter(v=>v.poison)),2);break;
 case "LS-L3":case "LM-L3":this.oracle(i);break;
 case "LS-L4":{let chosen=[];for(let k=0;k<2;k++){let v=this.ally(i,"Choose ally",a().filter(x=>!chosen.includes(x)));if(!v)break;chosen.push(v);v.weatherproof=true;this.boost(v,1);}break;}
 case "LG-L1":{let v=ally();if(v){this.boost(v,1);v.growth=Math.max(v.growth,4);}break;}
 case "LG-L2":a().filter(v=>v.growth).forEach(v=>this.boost(v,1));break;
 case "LG-L3":this.resurrect(i,v=>v.c.level===1&&v.c.f==="LG",0,"back");break;
 case "LG-L4":{let v=this.draw(i)[0];if(v&&v.growth&&this.pick(i,"Play drawn GROWTH unit?",["Play","Keep"])==="Play"){p.hand.splice(p.hand.indexOf(v),1);v.power=Math.max(1,v.power-1);this.deploy(i,v,v.c.row);}break;}
 case "LM-L1":{let v=ally();if(v){v.weatherproof=true;this.boost(v,2);}break;}
 case "LM-L2":this.resurrect(i,v=>v.c.level<=2,-2);break;
 case "LM-L4":{let v=a().sort((x,y)=>y.power-x.power)[0];if(v){this.boost(v,3);v.fixed=true;}break;}
 case "LC-L1":this.fromDeck(i,v=>v.c.f==="LC"&&v.c.level===1,row(),true);break;
 case "LC-L2":this.revealHand(o);this.draw(i);break;
 case "LC-L3":this.poison(enemy());this.boost(ally(),1);break;
 case "LC-L4":{let v=this.p[o].deck[0];if(v){if(this.pick(i,"Enemy top: "+v.c.name,["Both draw","Enemy draws"])==="Both draw"){this.p[o].deck.push(this.p[o].deck.shift());this.draw(i);this.draw(o);}else this.draw(o);}break;}
 }this.end(i);return true;}
 play(i,uid){let p=this.p[i];if(this.finished||i!==this.turn||p.passed)return false;let k=p.hand.findIndex(u=>u.uid===uid);if(k<0)return false;let u=p.hand.splice(k,1)[0];if(u.c.row==="effect"){this.say("Player "+(i+1)+" plays "+u.c.name+".");this.effect(i,u.c);p.grave.push(u);}else this.deploy(i,u,u.c.row);this.end(i);return true;}
 end(i){let p=this.p[i];for(let v of this.allies(i)){if(v.growth&&v.grown<v.growth&&!v.locked){v.grown++;this.boost(v,1);}if(v.c.id==="LC-7"&&!v.returned&&this.pick(i,"Return Vanishing Hitchhiker?",["Keep","Return"])==="Return"){let x=this.returnHand(i,v);x.returned=true;x.power=Math.max(1,x.c.power-1);}}
 for(let v of this.allies(1-i).slice())if(v.poison)this.harm(v,1);
 this.advance(i);}
 pass(i){if(this.finished||i!==this.turn||this.p[i].passed)return false;this.p[i].passed=true;this.say("Player "+(i+1)+" passes.");this.advance(i);return true;}
 advance(i){if(this.p.every(p=>p.passed)){this.resolve();return;}this.turn=this.p[1-i].passed?i:1-i;for(let m of this.miasma.filter(m=>m.owner===this.turn))for(let v of this.enemies(this.turn,m.row).slice())if(!v.weatherproof)this.harm(v,1);}
 resolve(){let scores=[this.score(0),this.score(1)];this.lastScores=scores;let winner=scores[0]===scores[1]?-1:scores[0]>scores[1]?0:1;this.say("Round "+this.round+": "+scores.join(" – ")+(winner===-1?" (tie)":"; player "+(winner+1)+" wins."));
 if(winner===-1)this.p.forEach(p=>p.wins++);else this.p[winner].wins++;
 if(this.p.some(p=>p.wins>=2)||this.round>=3){this.finished=true;this.winner=this.p[0].wins===this.p[1].wins?-1:this.p[0].wins>this.p[1].wins?0:1;return;}
 for(let p of this.p){p.grave.push(...ROWS.flatMap(r=>p.board[r]));p.board={front:[],middle:[],back:[]};p.passed=false;p.leaderUsed=false;p.freeze=false;p.lockedRows=new Set();p.veil=false;p.cancel=false;p.traps=[];}
 this.weather={};this.miasma=[];this.round++;this.turn=winner<0?1-this.turn:1-winner;this.p.forEach((p,i)=>this.draw(i,2));this.say("Round "+this.round+" begins. Player "+(this.turn+1)+" starts.");}
 aiStep(){let i=1,p=this.p[i];if(this.finished||this.turn!==i)return;let gap=this.score(i)-this.score(0),opp=this.p[0];if(opp.passed&&gap>0)return this.pass(i);if(!p.hand.length){if(!p.leaderUsed)return this.leader(i);return this.pass(i);}
 if(!opp.passed&&p.hand.length<=3&&gap<-12&&this.round<3)return this.pass(i);
 if(!p.leaderUsed&&this.allies(i).length>=2&&this.random()<.35)return this.leader(i);
 const value=u=>{let c=u.c;if(c.row!=="effect")return u.power+(this.weather[c.row]&&!u.weatherproof?-u.power+1:0)+(/SWARM|RESURRECT|HEX|POISON|GROWTH/.test(c.rules)?2:0)+this.random();
 let e=this.enemies(i).length,a=this.allies(i).length;
 if(c.id==="N-5")return Object.keys(this.weather).length?7:-4;
 if(["N-1","N-2","N-3"].includes(c.id)){let r={"N-1":"back","N-2":"front","N-3":"middle"}[c.id];return this.scoreRow(0,r)-opp.board[r].length-this.scoreRow(i,r)+p.board[r].length;}
 if(["N-4","LF-S1","LG-S4"].includes(c.id))return Math.max(...ROWS.map(r=>this.scoreRow(i,r)))*.8;
 if(/RESURRECT/.test(c.rules))return p.grave.some(v=>ROWS.includes(v.c.row))?7:-3;
 return Math.min(6,(a+e)*.7)-1+this.random();};
 let best=p.hand.slice().map(u=>[u,value(u)]).sort((a,b)=>b[1]-a[1])[0][0];return this.play(i,best.uid);}
}
if(typeof module!=="undefined")module.exports={WildGame,ROWS,shuffle};
