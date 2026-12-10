/* Page Neotone — interactions des cas d'usage (10/12/2026). Partagé par les 6 langues.
   Tous les textes viennent du HTML (attributs data-*) : ce fichier ne contient aucune phrase.
   Sans JS, la page reste lisible : les widgets marqués .js-seul sont simplement masqués. */
(function(){
'use strict';
var D=document,R=D.documentElement,LANG=(R.lang||'fr').slice(0,2);
var calme=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,c){return (c||D).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))}

/* =====================================================================
   1. Notation des notes : Do Ré Mi ↔ A B C (localStorage « neo_notation »)
   ===================================================================== */
var CLE='neo_notation';
var SOLF={fr:['Do','Ré','Mi','Fa','Sol','La','Si'],es:['Do','Re','Mi','Fa','Sol','La','Si']};
var SOLF_DEF=['Do','Re','Mi','Fa','Sol','La','Si'];
var LETTRES='CDEFGAB';
var mode=(function(){var v=null;try{v=localStorage.getItem(CLE)}catch(e){}
  if(v==='solfege')return 's';if(v==='lettres')return 'l';
  return (LANG==='fr'||LANG==='es')?'s':'l'})();
/* n : « C », « F# », « Bb » ; renvoie le nom affiché */
function nomNote(n,m){
  m=m||mode;var l=n.charAt(0).toUpperCase(),acc=n.slice(1),i=LETTRES.indexOf(l);if(i<0)return n;
  if(m==='s'){var t=(SOLF[LANG]||SOLF_DEF)[i];return t+(acc==='#'?'♯':acc==='b'?'♭':'')}
  if(LANG==='de'){ /* usage allemand : H = si, B = si bémol, dièse « -is », bémol « -es » */
    if(l==='B'&&!acc)return 'H';if(l==='B'&&acc==='b')return 'B';
    if(acc==='#')return l+'is';
    if(acc==='b')return (l==='E'||l==='A')?l+'s':l+'es';
    return l}
  if(LANG==='hu'){ /* usage hongrois : H = si, B = si bémol, dièse « -isz », bémol « -esz » */
    if(l==='B'&&!acc)return 'H';if(l==='B'&&acc==='b')return 'B';
    if(acc==='#')return l+'isz';
    if(acc==='b')return (l==='E'||l==='A')?l+'sz':l+'esz';
    return l}
  return l+(acc==='#'?'♯':acc==='b'?'♭':'')}
function rendNote(el){
  var n=el.getAttribute('data-n');if(!n)return;
  var t=nomNote(n);if(el.hasAttribute('data-min')&&mode==='s')t=t.toLowerCase();
  el.textContent=t+(el.getAttribute('data-o')||'')+(el.getAttribute('data-s')||'')}
var abonnes=[];
function rendTout(){$$('.note[data-n]').forEach(rendNote);abonnes.forEach(function(f){f()});
  $$('[data-notation]').forEach(function(b){b.setAttribute('data-mode',mode);b.setAttribute('aria-pressed',mode==='s'?'true':'false')})}
function bascule(){mode=mode==='s'?'l':'s';try{localStorage.setItem(CLE,mode==='s'?'solfege':'lettres')}catch(e){}rendTout()}
$$('[data-notation]').forEach(function(b){b.hidden=false;b.addEventListener('click',bascule)});
/* le bouton suit le défilement : dans le menu en haut, puis flottant une fois le menu sorti de l'écran */
(function(){var b=$('[data-notation]'),h=$('.site-menu');if(!b||!h||!('IntersectionObserver' in window))return;
  new IntersectionObserver(function(E){E.forEach(function(e){b.classList.toggle('flotte',!e.isIntersecting)})}).observe(h)})();

/* =====================================================================
   2. Son : échantillons du handpan de l'app (do3 → si4), WebAudio
   ===================================================================== */
var BASE='/handpan-app/neotone-assets/audio/';
var PCF=['C','Cs','D','Ds','E','F','Fs','G','Gs','A','As','B'];
var COUL=['#DC2626','#EF4444','#EA580C','#F97316','#EAB308','#16A34A','#22C55E','#0EA5E9','#6BCFFA','#0806FF','#5050FF','#EB00FF'];
var ctx=null,tampons={},sources=[],minuteurs=[],surFin=null;
function audio(){if(!ctx){var A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ctx=new A()}
  if(ctx.state==='suspended')ctx.resume();return ctx}
function charge(midi){if(midi<48||midi>71)return Promise.resolve(null);
  if(!tampons[midi]){var c=audio();var url=BASE+PCF[midi%12]+(Math.floor(midi/12)-1)+'.mp3';
    tampons[midi]=fetch(url).then(function(r){return r.arrayBuffer()}).then(function(a){
      return new Promise(function(ok,ko){c.decodeAudioData(a,ok,ko)})}).catch(function(){return null})}
  return tampons[midi]}
function sonne(midi,quand){var c=audio();if(!c)return;charge(midi).then(function(b){if(!b)return;
  var s=c.createBufferSource(),g=c.createGain();s.buffer=b;g.gain.value=.9;s.connect(g);g.connect(c.destination);
  var t=Math.max(c.currentTime,quand||0);s.start(t);sources.push({s:s,g:g});s.onended=function(){sources=sources.filter(function(x){return x.s!==s})}})}
function stoppe(){minuteurs.forEach(clearTimeout);minuteurs=[];
  if(ctx)sources.forEach(function(x){try{x.g.gain.setTargetAtTime(0,ctx.currentTime,.05);x.s.stop(ctx.currentTime+.3)}catch(e){}});
  sources=[];var f=surFin;surFin=null;if(f)f()}
/* joue une suite de notes MIDI ; parNote(i) à chaque note, fin() à la fin ou à l'arrêt */
function suite(midis,pas,parNote,fin){stoppe();var c=audio();if(!c)return;surFin=fin||null;
  Promise.all(midis.map(charge)).then(function(){var t0=c.currentTime+.08;
    midis.forEach(function(m,i){sonne(m,t0+i*pas);minuteurs.push(setTimeout(function(){parNote&&parNote(i)},(i*pas+.08)*1000))});
    minuteurs.push(setTimeout(function(){var f=surFin;surFin=null;minuteurs=[];if(f)f()},(midis.length*pas+.9)*1000))})}

/* =====================================================================
   3. Gammes de l'Atlas (intervalles repris de scales-db.ts de l'app)
   ===================================================================== */
var G={amara:['Amara',[0,2,3,7,10]],celtic_major:['Celtic Major',[0,2,4,7,9]],dorian:['Dorian',[0,2,3,5,7,9,10]],aeolian:['Aeolian',[0,2,3,5,7,8,10]],b_mourn:['B‑Mourn',[0,2,3,5,7,8,10]],
  hijaz:['Hijaz',[0,1,4,5,7,8,10]],hijaz_kar:['Hijaz Kar',[0,1,4,5,7,8,11]],romanian_hijaz:['Romanian Hijaz',[0,3,6,7,10]],maqam_rast:['Maqam Rast',[0,2,4,5,7,9,11]],maqam_nahawand:['Maqam Nahawand',[0,2,3,5,7,8,11]],
  pygmy:['Pygmy',[0,2,3,7,10]],low_pygmy:['Low Pygmy',[0,2,3,7,10]],ashakiran:['Ashakiran',[0,2,3,6,7,8,11]],saladin:['Saladin',[0,1,5,7,8,11]],equinox:['Equinox',[0,2,3,5,7,8,10]],
  akebono:['Akebono',[0,2,3,7,8]],kokin_joshi:['Kokin‑Joshi',[0,1,5,7,8]],iwato:['Iwato',[0,1,5,6,10]],hirajoshi:['Hirajoshi',[0,2,3,7,8]],sakura:['Sakura',[0,2,4,7,9]],
  sabye:['Sabye',[0,2,4,5,7,9,11]],jibuk:['Jibuk',[0,3,7,10]],paradise:['Paradise',[0,2,5,7,9]],voyager:['Voyager',[0,2,3,7,10]],lydian:['Lydian',[0,2,4,6,7,9,11]],
  kurd:['Kurd',[0,2,3,5,7,8,10]],astral:['Astral',[0,2,3,7,8,11]],mystic:['Mystic',[0,3,5,7,8,10]],cosmos:['Cosmos',[0,3,7,9,10]],moon:['Moon',[0,2,3,5,7,8]]};
var DIESES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],BEMOLS=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];
var CLES={C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,'A#':10,Bb:10,B:11};
/* orthographe : celle qui répète le moins de lettres (une seule lettre par degré, comme sur une partition) */
function orthographe(pcs,cle){function dbl(T){var v={},d=0;pcs.forEach(function(p){var l=T[p].charAt(0);if(v[l])d++;v[l]=1});return d}
  var a=dbl(DIESES),b=dbl(BEMOLS);if(b<a)return BEMOLS;if(a<b)return DIESES;return [5,10,3,8,1].indexOf(cle)>=0?BEMOLS:DIESES}
/* la gamme sur une octave, de la tonique (octave 3) à sa reprise à l'octave */
function gamme(id,cle){var iv=G[id][1],r=48+cle,m=iv.map(function(x){return r+x});m.push(r+12);
  var T=orthographe(iv.map(function(x){return (cle+x)%12}),cle);return {midis:m,noms:m.map(function(x){return T[x%12]})}}
function allerRetour(a){return a.concat(a.slice(0,-1).reverse())}

/* escale du rail : « ▶ Écouter » joue la gamme de la région */
var boutonActif=null;
function libelle(b,joue){var l=b.querySelector('.lib');if(l&&b.dataset.stop){if(!b._lib)b._lib=l.innerHTML;l.innerHTML=joue?b.dataset.stop:b._lib}b.setAttribute('aria-pressed',joue?'true':'false')}
$$('.at-ecoute[data-g]').forEach(function(b){b.hidden=false;b.addEventListener('click',function(){
  if(boutonActif===b){stoppe();return}
  var g=gamme(b.dataset.g,CLES[b.dataset.k]),pas=.42;var prec=boutonActif;stoppe();if(prec)libelle(prec,false);
  boutonActif=b;libelle(b,true);
  suite(allerRetour(g.midis),pas,null,function(){if(boutonActif===b){libelle(b,false);boutonActif=null}})})});

/* =====================================================================
   4. Atlas : fleur des 12 tonalités + régions + gammes + écoute
   ===================================================================== */
(function(){var w=$('[data-atlas-jeu]');if(!w)return;w.hidden=false;
  var fleur=$('.aj-fleur',w),coeur=$('.aj-coeur',w),regs=$$('.aj-regions button',w),zoneG=$('.aj-gammes',w),
    titre=$('.aj-sel>b',w),notes=$('.aj-notes',w),jouer=$('.aj-jouer',w),lent=$('.aj-lent',w);
  var etat={r:null,g:null,k:2},enCours=false;
  for(var p=0;p<12;p++){(function(p){var b=D.createElement('button');b.type='button';b.className='petale';b.dataset.pc=p;
    b.style.setProperty('--a',(p*30)+'deg');b.style.setProperty('--c',COUL[p]);
    b.addEventListener('click',function(){etat.k=p;maj();if(enCours)ecoute()});fleur.appendChild(b)})(p)}
  var petales=$$('.petale',fleur);
  function nomCle(pc,min){var T=orthographe(G[etat.g][1].map(function(x){return (pc+x)%12}),pc),t=nomNote(T[pc]);return min&&mode==='s'?t.toLowerCase():t}
  function maj(){
    petales.forEach(function(b){var pc=+b.dataset.pc,T=[5,10,3,8,1].indexOf(pc)>=0?BEMOLS:DIESES;b.textContent=nomNote(T[pc]);
      b.setAttribute('aria-pressed',pc===etat.k?'true':'false');b.setAttribute('aria-label',(w.dataset.tonalite||'')+' '+nomNote(T[pc]))});
    coeur.style.setProperty('--c',COUL[etat.k]);$('b',coeur).textContent=nomCle(etat.k,false);
    regs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.r===etat.r?'true':'false')});
    $$('button',zoneG).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.g===etat.g?'true':'false')});
    var gm=gamme(etat.g,etat.k);
    titre.textContent=(w.dataset.titre||'{g} {k}').replace('{g}',G[etat.g][0]).replace('{k}',nomCle(etat.k,w.dataset.titreMin==='1'));
    notes.innerHTML='';gm.noms.forEach(function(n,i){var li=D.createElement('li');li.textContent=nomNote(n);li.style.setProperty('--c',COUL[gm.midis[i]%12]);notes.appendChild(li)})}
  function region(b){etat.r=b.dataset.r;etat.k=CLES[b.dataset.k];var ids=b.dataset.gammes.split(',');etat.g=ids[0];
    zoneG.innerHTML='';ids.forEach(function(id){var li=D.createElement('li'),x=D.createElement('button');x.type='button';x.dataset.g=id;x.textContent=G[id][0];
      x.addEventListener('click',function(){etat.g=id;maj();if(enCours)ecoute()});li.appendChild(x);zoneG.appendChild(li)});maj()}
  function etatBouton(on){enCours=on;jouer.setAttribute('aria-pressed',on?'true':'false');$('.lib',jouer).textContent=on?jouer.dataset.stop:jouer.dataset.play}
  function ecoute(){var gm=gamme(etat.g,etat.k),seq=allerRetour(gm.midis),n=gm.midis.length,lis=$$('li',notes),pas=lent.getAttribute('aria-pressed')==='true'?.8:.42;
    stoppe();etatBouton(true);
    suite(seq,pas,function(i){var k=i<n?i:2*n-2-i;lis.forEach(function(l,j){l.classList.toggle('joue',j===k)})},
      function(){lis.forEach(function(l){l.classList.remove('joue')});etatBouton(false)})}
  jouer.addEventListener('click',function(){if(enCours){stoppe();return}ecoute()});
  lent.addEventListener('click',function(){lent.setAttribute('aria-pressed',lent.getAttribute('aria-pressed')==='true'?'false':'true');if(enCours)ecoute()});
  regs.forEach(function(b){b.addEventListener('click',function(){region(b);if(enCours)ecoute()})});
  var dep=regs.filter(function(b){return b.hasAttribute('data-defaut')})[0]||regs[0];region(dep);
  abonnes.push(maj)})();

/* =====================================================================
   5. Chaos cognitif → mode Logique (fondu entre captures) + le bonhomme
   ===================================================================== */
var bonhomme=$('.bonhomme');
var POS_PERDU=[[40,40],[250,60],[60,190],[262,182],[150,24],[22,118],[280,122]];
function placePoints(perdu,aleatoire){if(!bonhomme)return;var pts=$$('.bh-point',bonhomme);
  bonhomme.classList.toggle('perdu',perdu);bonhomme.classList.toggle('trouve',!perdu);
  pts.forEach(function(c,i){var x,y;if(perdu){if(aleatoire){x=18+Math.random()*264;y=18+Math.random()*190;if(x>110&&x<190&&y>60)x=x<150?95:205}else{x=POS_PERDU[i][0];y=POS_PERDU[i][1]}}
    else{x=60+i*30;y=232}
    c.style.transform='translate('+x+'px,'+y+'px)'})}
placePoints(true,false);
(function(){var c=$('[data-chaos]');if(!c)return;c.classList.add('actif');
  var figs=$$('.chaos-cadre figure',c),chg=$('.chaos-change',c),sw=$('.chaos-logique',c),leg=$('.chaos-legende',c);
  var m='c',idx={c:0,l:0};
  function de(e){return figs.filter(function(f){return f.dataset.etat===e})}
  function maj(saut){var L=de(m);figs.forEach(function(f){f.classList.toggle('on',f===L[idx[m]])});
    sw.setAttribute('aria-checked',m==='l'?'true':'false');
    var cpt=(c.dataset.compteur||'{i} / {n}').replace('{i}',idx[m]+1).replace('{n}',L.length);
    leg.innerHTML='<span class="compteur">'+cpt+'</span>'+(m==='l'?c.dataset.legendeL:c.dataset.legendeC);
    if(saut&&!calme){c.classList.remove('saute');void c.offsetWidth;c.classList.add('saute')}}
  chg.addEventListener('click',function(){idx[m]=(idx[m]+1)%de(m).length;maj(m==='c');if(m==='c')placePoints(true,true)});
  sw.addEventListener('click',function(){m=m==='c'?'l':'c';maj(false);placePoints(m==='c',m==='c')});
  maj(false)})();

/* =====================================================================
   6. Dispositions vocales : tessiture do2 → sol5
   ===================================================================== */
(function(){var t=$('[data-tess]');if(!t)return;var TOT=43;
  var Z={profond:{pan:[[0,31]],voix:[[31,43]]},brillant:{pan:[[12,43]],voix:[[0,12]]},ample:{pan:[[0,24],[36,43]],voix:[[24,36]]}};
  var bs=$$('.tess-choix button',t),pan=$('.tess-pan',t),vx=$('.tess-voix',t),txt=$('.tess-texte',t);
  function barres(el,segs){var is=$$('i',el);segs.forEach(function(s,k){var i=is[k];if(!i){i=D.createElement('i');el.appendChild(i);is.push(i)}
    i.style.left=(s[0]/TOT*100)+'%';i.style.width=((s[1]-s[0])/TOT*100)+'%';i.style.opacity=1});
    for(var k=segs.length;k<is.length;k++){is[k].style.opacity=0;is[k].style.width='0'}}
  function choisis(b){var z=Z[b.dataset.d];bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    barres(pan,z.pan);barres(vx,z.voix);txt.innerHTML=b.dataset.texte;$$('.note[data-n]',txt).forEach(rendNote)}
  bs.forEach(function(b){b.addEventListener('click',function(){choisis(b)})});choisis(bs[0])})();

/* =====================================================================
   7. Essayer avec le son de l'app : démonstration du principe
   ===================================================================== */
(function(){var d=$('[data-essai]');if(!d)return;d.hidden=false;
  var ms=$$('.ed-mode button',d),pads=$('.ed-pads',d),cur=ms[0];
  function notesDe(b){var id=b.dataset.g,cle=CLES[b.dataset.k],iv=G[id][1],out=[];
    for(var o=0;out.length<8;o+=12){iv.forEach(function(x){if(out.length<8)out.push(48+cle+o+x)})}
    var T=orthographe(iv.map(function(x){return (cle+x)%12}),cle);return out.map(function(m){return {m:m,n:T[m%12]}})}
  function maj(){var N=notesDe(cur);ms.forEach(function(b){b.setAttribute('aria-pressed',b===cur?'true':'false')});
    $$('button',pads).forEach(function(p,i){var x=N[i];p.dataset.m=x.m;$('i',p).textContent=nomNote(x.n)+(Math.floor(x.m/12)-1)})}
  for(var i=0;i<8;i++){(function(i){var li=D.createElement('li'),p=D.createElement('button');p.type='button';
    p.innerHTML='<small>'+(d.dataset.pad||'#')+' '+(i+1)+'</small><i></i>';
    p.addEventListener('click',function(){if(surFin)stoppe();sonne(+p.dataset.m);p.classList.add('tape');setTimeout(function(){p.classList.remove('tape')},160)});
    li.appendChild(p);pads.appendChild(li)})(i)}
  ms.forEach(function(b){b.addEventListener('click',function(){cur=b;maj()})});maj();abonnes.push(maj)})();

/* =====================================================================
   8. Avant / après (texte collé → partition)
   ===================================================================== */
$$('[data-avap]').forEach(function(a){a.classList.add('actif');var f=$$('.avap-cadre figure',a),b=$('.avap-bascule',a),i=0;
  function maj(){f.forEach(function(x,k){x.classList.toggle('on',k===i)});$('.lib',b).textContent=i?b.dataset.l1:b.dataset.l0;b.setAttribute('aria-pressed',i?'true':'false');
    var c=$('.avap-legende',a);if(c)c.textContent=f[i].querySelector('figcaption').textContent}
  b.addEventListener('click',function(){i=1-i;maj()});maj()});

/* =====================================================================
   9. Cartes d'accords : retourner au clic, au doigt ou au clavier
   ===================================================================== */
$$('.carte-acc button').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true')})});

/* =====================================================================
   10. M'entraîner : l'accélération (+5 BPM toutes les 4 mesures, plafond)
   ===================================================================== */
(function(){var a=$('[data-accel]');if(!a)return;a.hidden=false;
  var dep=+a.dataset.depart||80,plaf=+a.dataset.plafond||100,bpmEl=$('.accel-bpm b',a),mes=$('.accel-mesures',a),btn=$('.accel-go',a),tm=null,bpm=dep,temps=0;
  for(var k=0;k<4;k++){var s=D.createElement('span');for(var j=0;j<4;j++)s.appendChild(D.createElement('i'));mes.appendChild(s)}
  var pts=$$('i',mes);
  function arret(){clearTimeout(tm);tm=null;pts.forEach(function(p){p.className=''});btn.setAttribute('aria-pressed','false');$('.lib',btn).textContent=btn.dataset.play}
  function tic(){var t=temps%16;if(t===0&&temps>0&&bpm<plaf){bpm=Math.min(plaf,bpm+5);bpmEl.textContent=bpm}
    if(t===0)pts.forEach(function(p){p.className=''});pts[t].className='on'+(t%4===0?' t1':'');temps++;
    if(temps>16*8){arret();return}tm=setTimeout(tic,60000/bpm)}
  btn.addEventListener('click',function(){if(tm){arret();return}bpm=dep;temps=0;bpmEl.textContent=bpm;btn.setAttribute('aria-pressed','true');$('.lib',btn).textContent=btn.dataset.stop;tic()});
  bpmEl.textContent=dep})();

/* l'onglet ou la page cachée coupe le son */
D.addEventListener('visibilitychange',function(){if(D.hidden)stoppe()});
rendTout();
})();
