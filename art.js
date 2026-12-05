/* Editable original vector illustrations. Each card uses a stable, seeded scene.
   To replace an illustration, set ART_OVERRIDES[cardId] to an SVG/image path. */
// Painterly reference set. Until a file is installed, the original SVG remains visible.
const REFERENCE_CARDS=["LW-12","LF-12","LS-9","LG-9","LM-9","LC-3"];
// Selected artwork package v0.3. Absent files keep the vector fallback.
const PAINTED_CARD_IDS=["LW-L1","LW-L2","LW-L3","LW-L4","LW-1","LW-2","LW-3","LW-4","LW-5","LW-6","LW-7","LW-8","LW-9","LW-10","LW-11","LW-12","LF-L1","LF-L2","LF-L3","LF-L4","LF-1","LF-2","LF-3","LF-4","LF-5","LF-6","LF-12","LS-L1","LS-L2","LS-L3","LS-L4","LS-2","LS-3","LS-9","LG-L1","LG-L2","LG-2","LG-4","LG-6","LG-9","LM-L1","LM-L2","LM-L3","LM-L4","LM-1","LM-2","LM-6","LM-9","LM-11","LC-L1","LC-L2","LC-L3","LC-L4","LC-1","LC-2","LC-3"];
const ART_OVERRIDES=Object.fromEntries(PAINTED_CARD_IDS.map(id=>[id,"assets/art/"+id+".webp"]));
const hashArt=s=>[...s].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261);
function cardArt(c){
 let seed=hashArt(c.id),r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const f=FACTIONS[c.f],sub=c.subject,uid="a"+c.id.replace(/[^a-z0-9]/gi,"")+Math.floor(r()*100000),p=(d,fill,stroke="none",w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const ell=(x,y,rx,ry,fill,stroke="none",w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
 const circ=(x,y,rad,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="'+fill+'"/>';
 const palettes={LW:["#102c4e","#77bde5","#e4e7bd","#365c7a"],LF:["#2f201c","#c18b51","#f5dc9e","#58694d"],LS:["#102d2d","#80a068","#f4cf80","#284f43"],LG:["#102b23","#609951","#e7d394","#305d38"],LM:["#21183b","#8959a9","#f8c981","#453572"],LC:["#111d2b","#52696a","#dded96","#34434b"],N:["#16293b","#7c9ca9","#d9d5b0","#344c65"]};
 let [dark,sky,light,ground]=palettes[c.f],s='<defs><linearGradient id="'+uid+'s" x2="0" y2="1"><stop stop-color="'+dark+'"/><stop offset="1" stop-color="'+sky+'"/></linearGradient><radialGradient id="'+uid+'g"><stop stop-color="'+light+'" stop-opacity=".65"/><stop offset="1" stop-color="'+light+'" stop-opacity="0"/></radialGradient></defs>';
 s+='<rect width="240" height="165" fill="url(#'+uid+'s)"/>'+circ(175,43,65,"url(#"+uid+"g)")+circ(175,43,17,light);
 if(c.f==="LM"||c.f==="LC"){for(let j=0;j<32;j++)s+=circ(Math.round(r()*240),Math.round(r()*94),r()*1.4+.3,light);}
 for(let layer=0;layer<3;layer++){let d="M0 165 L0 "+(95+layer*17);for(let j=0;j<=8;j++)d+=" L"+j*30+" "+Math.round(82+layer*18+r()*30);d+=" L240 165 Z";s+=p(d,[ground,"#2f4a47",dark][layer]);}
 if(["LF","LG","LC"].includes(c.f)){for(let j=0;j<9;j++){let x=Math.round(r()*240),h=24+r()*65,y=150-r()*12;s+=p("M"+(x-3)+" "+y+" L"+x+" "+(y-h)+" L"+(x+4)+" "+y+" Z",dark);s+=p("M"+(x-18)+" "+(y-15)+" L"+x+" "+(y-h)+" L"+(x+18)+" "+(y-15)+" L"+(x-15)+" "+(y-15)+" Z",dark);}}
 if(c.f==="LS"){for(let j=0;j<9;j++){let y=124+r()*35,x=r()*210;s+=p("M"+x+" "+y+" q15 -3 28 0","none",sky,.65);}}
 const shadow=ell(120,140,59,8,"#101b26");
 const bird=(name)=>{let owl=name==="owl",goose=name==="goose",white=/eagle|gannet|goose|owl|osprey/.test(name),body=name==="raven"||name==="blackbird"?"#26313d":name==="phoenix"?"#e96332":white?"#e6e4d5":"#957c55",wing=name==="phoenix"?"#f5a43a":name==="blackbird"?"#242b32":"#594b42";
 return ell(120,139,53,5,"#14232d")+p("M119 87 Q81 47 21 28 Q38 75 76 108 L110 110 Q82 124 65 136 L116 119 L139 106 Q181 101 219 36 Q170 41 131 78 Z",wing,dark,2)+p("M29 38 Q59 83 104 99 M46 49 Q72 77 107 91 M211 45 Q168 87 136 99 M187 55 Q165 81 138 87","none",light,1.3)+ell(122,98,19,30,body,dark,1.5)+p("M110 120 L98 142 L124 134 L142 143 L133 119 Z",wing,dark,1)+ell(124,owl?72:goose?65:76,owl?20:14,owl?17:16,white?"#f4eee1":body,dark,1)+p(owl?"M119 78 L128 78 L124 88 Z":"M134 76 L151 80 L135 85 L130 81 Z","#dca44f",dark,1)+circ(owl?116:130,73,2.8,"#182329")+(owl?circ(133,73,3,"#182329"):"")+(name==="blackbird"?ell(91,82,12,7,"#ce4033"):"")+p("M112 125 l-8 10 m17 -9 l-3 10","none","#d9ab57",2);};
 const mammal=(name)=>{let cat=/cougar|lynx|chimera|griffin/.test(name),hoof=/elk|caribou|moose|bison|unicorn|boar/.test(name),bear=/bear|grizzly|badger/.test(name),bison=name==="bison",moose=name==="moose",wolf=/wolf|coyote|dogman/.test(name),coat=cat?"#bd8f60":bear?"#544132":hoof?"#937048":"#817c73",head=hoof?"#b18b5b":coat;
 if(name==="unicorn"){coat="#f4eee6";head="#f1e4e4";}
 if(name==="chimera"){coat="#bd8f60";head=coat;}
 let d=shadow+p("M65 99 Q52 77 72 72 Q104 62 143 78 L159 100 L147 113 L93 114 L75 124 Z",coat,dark,2);
 if(bison)d+=ell(87,79,30,29,"#60432f",dark,2);
 d+=p("M73 104 L65 138 L77 138 L88 111 M111 111 L107 139 L120 139 L124 111 M139 103 L149 138 L161 138 L154 102",coat,dark,2);
 d+=p("M66 84 Q34 69 35 105 Q39 118 49 104 Q37 94 66 98",coat,dark,2);
 d+=p("M140 87 L151 60 L173 64 L191 86 L182 99 L156 99 Z",head,dark,2)+p("M151 65 L143 46 L161 59 M168 65 L184 48 L180 71",head,dark,2)+ell(181,87,9,6,dark)+circ(170,75,2.6,light);
 if(wolf)d+=p("M174 78 L197 88 L183 95 L172 90",head,dark,1.5);
 if(bear)d+=ell(148,61,7,8,coat,dark,1)+ell(175,62,7,8,coat,dark,1);
 if(/elk|caribou|moose/.test(name)){d+=p("M158 60 Q140 39 139 23 M155 50 L126 33 M149 40 L153 20 M174 62 Q193 40 196 22 M182 48 L211 34 M190 39 L183 19","none","#e0bc7c",moose?5:3);}
 if(bison)d+=p("M155 62 Q138 42 145 37 Q151 52 162 57 M174 65 Q194 50 188 43 Q190 57 179 69",light,dark,1);
 if(name==="boar")d+=p("M185 91 Q201 89 195 76 L201 92 L189 98",light,dark,1);
 if(name==="unicorn")d+=p("M171 65 L194 24 L179 70 Z","#f4cc65",dark,1)+p("M149 62 Q126 54 136 93 Q141 81 153 84",sky);
 if(name==="griffin")d+=p("M103 82 Q56 29 31 44 Q62 67 64 105 Q86 111 110 97",light,dark,2)+p("M183 80 L204 89 L185 95 Z","#d6aa53",dark,1);
 if(name==="chimera")d+=ell(123,63,14,15,head,dark,1)+ell(151,47,12,15,head,dark,1);
 return d;};
 const reptile=(name)=>{let turtle=/turtle|tortoise|slider|snapper/.test(name),snake=/snake|copperhead|sidewinder|serpent/.test(name),gator=name==="alligator",skin=name==="gila"?"#d48354":snake?"#b18d50":gator?"#627b4a":"#9eb168",d=shadow;
 if(snake){d+=p("M40 124 Q22 81 72 79 Q135 77 133 116 Q128 149 76 132 Q55 119 92 105 Q149 96 173 69","none",dark,21)+p("M40 124 Q22 81 72 79 Q135 77 133 116 Q128 149 76 132 Q55 119 92 105 Q149 96 173 69","none",skin,16)+p("M43 117 Q32 91 73 87 Q123 86 124 116 M77 124 Q65 118 99 108","none","#e4c67d",3)+p("M163 73 Q160 53 183 52 Q205 55 207 66 L183 81 Z",skin,dark,2)+circ(188,62,3,"#172e29")+p("M205 67 l14 2 m-5 -1 l4 -4","none","#ef8877",1.5);return d;}
 if(turtle){d+=p("M51 115 L37 130 L65 130 L79 112 M139 110 L153 132 L173 128 L157 105",skin,dark,2)+ell(117,98,62,35,"#5b7448",dark,2)+p("M66 96 L90 74 L120 65 L146 77 L172 99 L146 119 L113 126 L84 116 Z M90 74 L96 98 L84 116 M96 98 L124 88 L146 77 M124 88 L146 110 L146 119 M96 98 L113 126 M146 110 L172 99","none","#d3bd78",2)+ell(180,101,21,12,skin,dark,2)+circ(187,97,3,dark);return d;}
 d+=p("M91 103 Q57 117 26 103 Q44 132 83 122 L128 111 L171 112 L205 98 L171 89 L139 88 Q111 78 91 103 Z",skin,dark,2)+p("M87 102 L65 80 L59 87 L78 109 M112 109 L99 132 L115 135 L128 111 M145 103 L155 80 L169 84 L157 109",skin,dark,2);
 if(gator)d+=p("M155 91 L216 90 L221 100 L164 110 Z",skin,dark,2)+p("M176 101 L219 98 M180 101 l3 5 m8 -6 l3 5 m8 -6 l3 5","none","#f1d9a5",1.5);
 else d+=p("M157 91 Q185 78 202 92 L193 109 L165 111",skin,dark,2);
 if(name==="horned lizard")d+=p("M158 91 l-4 -15 l13 11 l6 -18 l7 17 l12 -13 l-2 17",light,dark,1);
 for(let j=0;j<12;j++)d+=ell(91+r()*64,92+r()*16,3,1.6, name==="gila"?dark:"#c3bf84");
 return d+circ(187,94,2.8,dark);};
 const plant=(name)=>{let d=shadow,tree=/redwood|forest|maple|fir|oak|cedar|aspen/.test(name),conifer=/redwood|fir|cedar/.test(name),leaf="#7bbf62",stem="#5d4833";
 if(tree){let n=name==="forest"||name==="aspen"?5:1;for(let j=0;j<n;j++){let x=n===1?120:50+j*34,y=139,h=n===1?112:65+r()*42;d+=p("M"+(x-7)+" "+y+" L"+(x-3)+" "+(y-h)+" L"+(x+5)+" "+(y-h)+" L"+(x+9)+" "+y+" Z",name==="aspen"?"#e7d5ba":stem,dark,1);if(conifer){for(let k=0;k<4;k++)d+=p("M"+x+" "+(y-h+k*18)+" L"+(x-18-k*8)+" "+(y-h+43+k*18)+" L"+(x+18+k*8)+" "+(y-h+43+k*18)+" Z",k%2?"#50884d":"#386e45",dark,1);}else{for(let k=0;k<8;k++)d+=ell(x+(r()-.5)*64,y-h+15+r()*24,12+r()*17,10+r()*14,k%2?leaf:"#a7c979");}}return d;}
 if(name==="cactus")return d+p("M108 139 L108 48 Q108 36 120 36 Q132 36 132 48 L132 83 L151 83 L151 63 Q151 51 162 51 Q173 51 173 63 L173 92 Q173 105 157 105 L132 105 L132 139 Z M108 101 L80 101 Q66 101 66 86 L66 66 Q66 56 77 56 Q88 56 88 67 L88 79 L108 79 Z",leaf,dark,2)+p("M119 49 L119 132 M77 67 L77 86 M162 62 L162 92","none","#cee095",1.5);
 if(name==="mushroom"){for(let j=0;j<4;j++){let x=65+j*36,y=116-r()*33;d+=p("M"+(x-4)+" "+y+" L"+(x-6)+" 139 L"+(x+7)+" 139 L"+(x+4)+" "+y,"#ece1bd",dark,1)+p("M"+(x-26)+" "+y+" Q"+x+" "+(y-54)+" "+(x+26)+" "+y+" Q"+x+" "+(y+9)+" "+(x-26)+" "+y+" Z",j%2?"#c87449":"#a9c88b",dark,2);}return d;}
 if(name==="roots"){for(let j=0;j<18;j++){let x=25+r()*190,y=68+r()*72;d+=p("M120 66 Q"+x+" "+(y-30)+" "+x+" "+y+" l"+(r()*30-15)+" 13","none",j%2?light:leaf,1.5);}return d+ell(120,64,34,13,stem);}
 for(let j=0;j<9;j++){let x=40+j*20,y=69+r()*40;d+=p("M120 139 Q"+x+" 110 "+x+" "+y,"none",leaf,3)+ell(x-8,y+12,10,4,leaf);if(/flower|clover|blackberry/.test(name)){for(let k=0;k<5;k++){let a=k*1.256;d+=ell(x+Math.cos(a)*7,y+Math.sin(a)*7,5,5,name==="blackberry"?"#583953":name==="clover"?"#bdd99c":k%2?"#e5ac66":"#f5de9f");}d+=circ(x,y,3,light);}else d+=p("M"+x+" "+y+" Q"+(x-24)+" "+(y-17)+" "+(x-15)+" "+(y+11)+" Q"+x+" "+(y+12)+" "+x+" "+y,leaf,dark,1);}
 return d;};
 const humanoid=(name)=>{let furry=/bigfoot|momo|ape|fouke|dogman|wendigo/.test(name),moth=name==="mothman",crawler=name==="nightcrawler",ghost=/hitchhiker|ghost|sprite/.test(name),skin=furry?"#4e3932":ghost?"#b9dce0":name==="frogman"||name==="lizard man"?"#6b9b64":"#96978e",d=shadow;
 if(crawler)return d+p("M108 54 Q120 41 135 54 L145 74 L155 137 L143 141 L126 93 L109 139 L95 139 L103 77 Z","#dddccd",dark,2);
 if(moth||name==="jersey devil")d+=p("M113 67 Q58 29 35 29 L45 77 L68 119 L107 99 M130 67 Q180 27 204 29 L193 77 L171 119 L132 99",dark,light,1);
 if(ghost)return d+p("M82 135 Q97 102 93 75 Q92 43 120 39 Q151 43 150 76 L159 135 L142 125 L123 140 L104 128 Z",skin,dark,2)+ell(112,65,4,6,dark)+ell(129,65,4,6,dark);
 d+=p("M102 77 Q77 75 66 108 L74 130 L85 129 L90 102 L98 111 L94 141 L110 143 L120 113 L132 143 L148 141 L143 111 L153 101 L160 129 L172 128 L171 108 Q162 78 140 77 Z",skin,dark,2)+ell(121,59,furry?19:15,20,skin,dark,2);
 if(/dogman|wendigo|jersey devil/.test(name))d+=p("M105 50 L98 23 L118 40 M134 45 L145 20 L144 52",skin,dark,2);
 if(name==="wendigo")d+=p("M108 45 L92 16 L77 11 M94 26 L102 10 M135 45 L151 17 L167 11 M150 29 L143 8","none","#d9ce9c",3);
 if(name==="flatwoods")d+=p("M91 71 L119 27 L150 71 L149 113 L171 140 L72 140 L95 111 Z","#537b68",dark,2)+ell(120,65,17,15,"#ac745f");
 if(name==="goblin")d+=p("M108 52 L86 39 L98 66 M133 52 L154 39 L144 66",skin,dark,2);
 if(name==="frogman")d+=ell(106,48,10,9,skin,dark,1)+ell(135,48,10,9,skin,dark,1);
 d+=circ(113,57,3,moth?"#ef5647":light)+circ(130,57,3,moth?"#ef5647":light);
 if(furry)for(let j=0;j<22;j++){let x=100+r()*42,y=78+r()*27;d+=p("M"+x+" "+y+" l3 5","none","#94765b",.7);}
 return d;};
 const dragon=(name)=>shadow+p("M72 108 Q43 116 32 93 Q58 101 77 82 Q111 62 148 87 L158 99 L147 119 L106 120 Z",sky,dark,2)+p("M101 85 Q66 26 37 23 L59 65 L43 80 L76 78 L89 107 Z M121 81 Q166 30 202 23 L184 62 L205 79 L165 78 L144 106 Z",name==="baby dragon"?"#dc9a6e":"#805292",light,1.7)+p("M140 88 L154 54 L168 51 L180 65 L202 76 L192 88 L169 83 L159 111",sky,dark,2)+p("M156 57 L151 36 L169 52 M175 60 L186 40 L183 65","#ecd6a1",dark,1)+circ(174,69,3,light)+p("M96 113 L86 139 L104 139 L117 117 M139 114 L151 139 L165 139 L151 107",sky,dark,2)+p("M200 78 Q218 71 236 80 Q222 89 236 100 Q210 98 199 83","#f0aa4c");
 const effect=()=>{let d="",cx=120,cy=83;for(let k=0;k<16;k++){let a=k*Math.PI/8;let x=cx+Math.cos(a)*58,y=cy+Math.sin(a)*58;d+=p("M"+cx+" "+cy+" L"+x+" "+y,"none",light,1);}d+=ell(cx,cy,45,45,dark,light,2);
 if(/storm|ice|fog|wind/.test(sub))d+=p("M72 77 Q95 53 109 68 Q132 43 150 69 Q174 68 174 87 L76 87 Z",light,dark,2)+p("M121 85 L106 107 L125 105 L110 132 L151 98 L133 99 L143 85",sky);
 else if(/fire|campfire/.test(sub))d+=p("M120 39 Q150 75 134 81 Q160 65 155 100 Q149 130 119 130 Q78 123 89 95 Q101 79 106 58 Q102 87 120 84 Z","#e9994c",light,2);
 else if(/foot|claw/.test(sub))d+=ell(120,90,20,32,light)+[0,1,2,3,4].map(k=>ell(95+k*12,53+Math.abs(2-k)*4,5,8,light)).join("");
 else if(/banner|horn/.test(sub))d+=p("M100 45 L103 125 L110 125 L107 50 L152 63 L109 88 Z",light,sky,2);
 else if(sub==="trap")d+=p("M75 67 L165 67 L144 113 L96 113 Z M88 72 L105 102 L120 75 L134 102 L152 72","none",light,3);
 else if(sub==="camera")d+=p("M80 61 L160 61 L172 108 L68 108 Z",light,dark,2)+ell(120,84,20,20,dark,sky,2);
 else d+=p("M120 38 L131 71 L165 83 L131 95 L120 128 L109 95 L75 83 L109 71 Z",light,sky,2);
 return d;};
 let figure;
 if(c.row==="effect"&&!/wolf|bear|phoenix|snake|vine|wildflower|sprout|flower|flock/.test(sub))figure=effect();
 else if(c.f==="LW"&&!/wind|storm|flock/.test(sub)||sub==="phoenix"||sub==="thunderbird")figure=bird(sub);
 else if(c.f==="LF"||/unicorn|griffin|chimera/.test(sub))figure=mammal(sub);
 else if(c.f==="LS"&&!/fog|trap|eye/.test(sub))figure=reptile(sub);
 else if(c.f==="LG"||/vine|sprout|flower/.test(sub))figure=plant(sub);
 else if(/dragon|drake|leviathan/.test(sub))figure=dragon(sub);
 else if(c.f==="LC"&&!/campfire|foot|fog|camera/.test(sub)||/giant|golem|sprite|ghost/.test(sub))figure=humanoid(sub);
 else figure=effect();
 s+=figure;
 for(let j=0;j<12;j++){let x=r()*240,y=146+r()*19;s+=p("M"+x+" "+y+" l"+(r()*12-6)+" -"+(3+r()*9),"none",sky,.8);}
 s+='<rect x="2" y="2" width="236" height="161" rx="4" fill="none" stroke="'+f.accent+'" stroke-opacity=".65"/>';
 const fallback='<svg class="art-image" viewBox="0 0 240 165" role="img" aria-label="'+c.name+' illustration" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
 if(!ART_OVERRIDES[c.id])return fallback;
 return '<span class="art-stack">'+fallback+'<img class="art-image painted-art" src="'+ART_OVERRIDES[c.id]+'" alt="'+c.name+' illustration" loading="lazy" decoding="async" onerror="this.remove()"></span>';
}
