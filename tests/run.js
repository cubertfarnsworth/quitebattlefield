'use strict';
// Testlauf ohne Abhängigkeiten:  node tests/run.js   (oder: npm test)
const fs=require('fs'),vm=require('vm'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const js=html.match(/<script>([\s\S]*)<\/script>/)[1].replace('"use strict";','');
const P=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:P(),apply:()=>P(),set:()=>true,construct:()=>P()});
const mock={mode:'quiet',amp:0.001};
class Ctx{constructor(){this.state='running';this.sampleRate=48000;this.destination={}}
 resume(){return Promise.resolve()}close(){return Promise.resolve()}addEventListener(){}
 createAnalyser(){return{connect(){},disconnect(){},getFloatTimeDomainData(b){for(let i=0;i<b.length;i++)b[i]=mock.mode==='zeros'?0:mock.amp*Math.sin(i*.3)}}}
 createMediaStreamSource(){return{connect(){},disconnect(){}}}createGain(){return{gain:{value:1},connect(){},disconnect(){}}}
 createScriptProcessor(){return{connect(){},disconnect(){},onaudioprocess:null}}}
const track={label:'Test',muted:false,readyState:'live',enabled:true,addEventListener(){},stop(){},applyConstraints:async()=>{mock.amp=0.001}};
const stream={getTracks:()=>[track],getAudioTracks:()=>[track]};
const said=[];class Utt{constructor(t){this.text=t}}
const synth={getVoices:()=>[{name:'Anna',lang:'de-DE',localService:true},{name:'Daniel',lang:'en-GB',localService:true},{name:'Monica',lang:'es-ES',localService:true},{name:'Amelie',lang:'fr-FR',localService:true}],speak(u){said.push([u.lang,u.voice&&u.voice.name,u.text])},cancel(){},addEventListener(){}};
const doc={getElementById:()=>P(),createElement:()=>P(),addEventListener(){},removeEventListener(){}};
const ctx={document:doc,window:{},addEventListener(){},requestAnimationFrame(){},performance:{now:()=>0},localStorage:{getItem:()=>null,setItem(){}},setTimeout(){},navigator:{mediaDevices:{getUserMedia:async()=>stream,enumerateDevices:async()=>[]}},console,Math,location:{hostname:'x'},isSecureContext:true,AudioContext:Ctx,speechSynthesis:synth,SpeechSynthesisUtterance:Utt};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(js+';this.__api=window.__stille',ctx);
const A=ctx.__api,S=A.S,MS=A.MS();
let pass=0,fail=0;
const ok=(c,msg)=>{if(c){pass++;console.log('  ✓',msg)}else{fail++;console.log('  ✗ FEHLER:',msg)}};
const run=async sec=>{for(let t=0;t<sec;t+=1/60){A.update(1/60);await Promise.resolve();await Promise.resolve()}};
(async()=>{
 console.log('Ruhezeit & Mikrofon');
 A.newRound();S.set.sound=false;mock.mode='quiet';mock.amp=0.001;await A.micOn();ok(S.mic.on,'Mikrofon lässt sich aktivieren');
 S.cal={t:0,sum:0,samples:[]};await run(6);ok(S.mic.calibrated,'Kalibrierung wird abgeschlossen');
 A.startCalm();await run(10);ok(Math.abs(S.calm-10)<.3&&!S.tr.paused,'Ruhe zählt die Ruhezeit hoch');
 mock.amp=0.1;await run(4);ok(S.tr.paused,'Anhaltender Lärm pausiert die Ruhezeit');
 const t0=S.calm;await run(3);ok(Math.abs(S.calm-t0)<.05,'Während der Pause läuft die Zeit nicht weiter');
 mock.amp=0.001;await run(6);ok(!S.tr.paused&&S.calm>t0+1,'Nach Ruhe läuft die Zeit weiter');ok(S.calm>=t0,'Bereits gesammelte Ruhezeit geht nie verloren');
 A.newRound();mock.amp=0.001;await A.micOn();S.mic.calibrated=true;S.phase='calm';S.tr.reset();
 for(let i=0;i<30;i++){mock.amp=(i>=12&&i<15)?0.2:0.001;await run(1/10)}   // Lärmstoß von 0,3 s (+ ca. 0,4 s Nachklingen der Glättung): unter der Toleranz von 1 s
 ok(!S.tr.paused&&S.calm>2.5,'Ein kurzer Geräuschstoß (0,3 s) pausiert die Ruhezeit nicht (Toleranz)');
 A.newRound();mock.mode='zeros';await A.micOn();S.mic.calibrated=true;S.phase='calm';S.tr.reset();await run(3.5);
 ok(S.calm===0,'Mikrofon liefert nur Nullen: Zeit läuft nicht blind weiter');
 A.newRound();mock.mode='quiet';mock.amp=1e-6;await A.micOn();await run(5);ok(S.agcTried&&S.set.micProc,'Extrem leises Signal: Browser-Verstärkung wird zugeschaltet');
 A.newRound();A.S.mic.on=false;S.phase='calm';S.manualRun=true;S.tr.reset();await run(5);ok(S.calm>4.5,'Manueller Modus ohne Mikrofon zählt Ruhezeit');
 console.log('Freischaltungen');
 A.newRound();S.phase='calm';S.manualRun=true;S.mic.on=false;const got={};let t=0;
 while(t<910){A.update(.5);t+=.5;for(const u of S.unlocked)if(!(u in got))got[u]=t}
 const want={sword:30,archer:60,knight:180,unicorn:300,wizard:420,dragon:600,hero:900};
 for(const k in want)ok(got[k]===want[k],`${k} erscheint nach ${want[k]} Sekunden`);
 ok(S.unlocked.length===7&&new Set(S.unlocked).size===7,'Jede Einheit erscheint nur einmal');


 console.log('Mehrsprachige Oberfläche');
 let dictOk=true;for(const row of A.DICT){const ph=x=>(x.match(/\{\d\}/g)||[]).sort().join();if(row.length!==4||row.some(x=>!x)||row.some(x=>ph(x)!==ph(row[0]))){dictOk=false;console.log('   Problem im Wörterbuch:',row[0].slice(0,50))}}
 ok(dictOk,`Wörterbuch: ${A.DICT.length} Einträge, vier Sprachen vollständig, Platzhalter überall gleich`);
 A.setLang('en');ok(A.tr('Ritter')==='Knight'&&A.tr('🎚 Kalibrieren')==='🎚 Calibrate'&&A.tf('Noch {0} Minuten bis {1}!','1:18',A.tr('zum Ritter'))==='Only 1:18 minutes until the Knight!','Englisch: Einheiten, Knöpfe und Sätze mit Zahlen werden übersetzt');
 A.setLang('es');ok(A.tr('✨ Neu: Ritter!')==='✨ Nuevo: Caballero!'&&A.tr('Kalibriert: Ruhepegel -60 dBFS, Grenze -50 dBFS. Jetzt kann die Ruhephase starten.').startsWith('Calibrado: nivel de silencio -60'),'Spanisch: gespeicherte Meldungen mit Zahlen werden übersetzt');
 A.setLang('fr');ok(A.tf('Freigeschaltet: {0}','Épéiste')==='Débloqué : Épéiste'&&A.tr('Unbekannter deutscher Satz hier')==='Unbekannter deutscher Satz hier','Französisch: Sätze übersetzt, unbekannte Texte bleiben unverändert (Rückfall auf Deutsch)');
 A.setLang('de');ok(A.tr('Ritter')==='Ritter'&&A.tf('Noch {0} Minuten bis {1}!','1:18','zum Ritter')==='Noch 1:18 Minuten bis zum Ritter!','Deutsch bleibt unverändert');
 console.log('Sprachausgabe');
 S.set.sound=false;S.set.voice='off';said.length=0;A.speak('x');ok(said.length===0,'Aus: es wird nichts gesprochen');
 for(const l of['de','en','es','fr']){said.length=0;S.set.voice=l;A.newRound();A.speak(A.tx('start'));A.unlock('unicorn');
  ok(said.length>=2&&said[0][0].startsWith(l)&&!!said[0][1]&&said[1][2].length>3,`${l}: Stimme "${said[0]&&said[0][1]}" spricht «${said[0]&&said[0][2]}»`)}
 S.set.voice='en';ok(A.spokenTime(61)==='1 minute and 1 second'&&A.spokenTime(125)==='2 minutes and 5 seconds','Zeitansage Englisch korrekt');
 S.set.voice='de';ok(A.spokenTime(60)==='1 Minute'&&A.spokenTime(125)==='2 Minuten und 5 Sekunden','Zeitansage Deutsch korrekt');S.set.voice='off';
 console.log('Verstärkungen nach dem Drachen');
 S.set.debug=true;const toSec=sec=>{while(S.calm<sec&&S.phase==='calm')A.update(.5)};
 A.newRound();S.set.bal='auto';S.set.diff='normal';A.startCalm();S.manualRun=true;S.mic.on=false;
 toSec(901);ok(S.unlocked.includes('hero')&&S.extras.length===0,'Bei 15:00 kommt die 7. Einheit (Held), noch keine Verstärkung');
 toSec(1021);ok(S.extras.length===1,'Bei 17:00 kommt die erste Verstärkung');
 toSec(1021+120*5);ok(S.extras.length===6,'Danach alle 2 Minuten eine weitere Verstärkung');
 const fb=S.foes.slice();toSec(1021+120*8);ok(fb.every(f=>S.foes.includes(f)),'Gegner bleiben bestehen, es kommen nur neue dazu');
 toSec(1021+120*30);ok(S.units.length===24&&S.phase==='calm','Sehr lange Ruhephase: Armee stoppt bei 24 Einheiten, kein Abbruch ('+Math.floor(S.calm/60)+' Min.)');
 for(const diff of['easy','normal','hard'])for(const k of[4,18]){let w=0;const T=4;
  for(let i=0;i<T;i++){A.newRound();S.set.bal='auto';S.set.diff=diff;A.startCalm();S.manualRun=true;S.mic.on=false;toSec(900+120*k+5);A.endCalm(false);A.startBattle();let n=0;while(S.phase==='battle'&&n++<8000)A.battleStep(.05);
   if(S.units.some(u=>u.def<0&&u.hp>0)&&!S.foes.some(u=>u.def<0&&u.hp>0))w++}
  ok(w>=3,`${diff}, +${k} Verstärkungen: Siege ${w}/${T} (faire Siegchance)`)}
 S.set.debug=false;

 console.log('Fraktionen (eigene × Gegner, echter Spielverlauf)');
 ok(Object.values(A.FACTIONS).every(f=>f.units.length>=7)&&Object.keys(A.FACTIONS).length===6,'Alle 6 Fraktionen haben mindestens 7 Einheiten');
 for(const own of Object.keys(A.FACTIONS))for(const foe of Object.keys(A.FACTIONS))for(const diff of['normal','hard'])for(const k of[2,7]){let w=0;const T=2;
  for(let i=0;i<T;i++){S.set.ownF=own;S.set.foeF=foe;S.set.bal='auto';S.set.diff=diff;A.newRound();for(let j=0;j<k;j++){A.unlock(A.MS()[j].u)}
   A.startBattle();let n=0;while(S.phase==='battle'&&n++<6000)A.battleStep(.05);
   if(S.units.some(u=>u.def<0&&u.hp>0)&&!S.foes.some(u=>u.def<0&&u.hp>0))w++}
  ok(w>=1,`${own} gegen ${foe}, ${diff}, ${k} Einheiten: Siege ${w}/${T}`)}
 S.set.ownF='humans';S.set.foeF='orcs';A.newRound();
 console.log('Gegnerarmee bleibt stabil');
 for(const diff of['easy','normal','hard']){A.newRound();S.set.bal='auto';S.set.diff=diff;S.set.sound=false;let prev=[],lost=0;
  for(const m of MS){A.unlock(m.u);const now=S.foes.slice();lost+=prev.filter(p=>!now.includes(p)).length;prev=now}
  const before=S.foes.slice();A.startBattle();ok(lost===0&&before.every(u=>S.foes.includes(u)),`Stufe ${diff}: keine Gegner verschwinden oder werden ersetzt`)}
 console.log('Kampf und Balancing (echter Spielverlauf, 8 Kämpfe je Stufe)');
 for(const diff of['easy','normal','hard'])for(let k=1;k<=MS.length;k++){let w=0;const T=8;
  for(let i=0;i<T;i++){A.newRound();S.set.bal='auto';S.set.diff=diff;S.set.sound=false;for(let j=0;j<k;j++){A.unlock(MS[j].u)}
   A.startBattle();let n=0;while(S.phase==='battle'&&n++<5000)A.battleStep(.05);
   if(S.units.some(u=>u.def<0&&u.hp>0)&&!S.foes.some(u=>u.def<0&&u.hp>0))w++}
  ok(w>=6,`${diff}, ${k} Einheit(en): Siege ${w}/${T} (faire Siegchance)`)}
 A.newRound();S.set.bal='manual';Object.assign(S.set,{c_orcAxe:10,c_orcBow:10,c_troll:5,c_wolfRider:5,c_minotaur:3,c_hydra:2});A.buildFoes();S.unlocked=MS.map(m=>m.u);S.units=S.unlocked.map(id=>A.mkUnit(id,'me',A.SLOT[id][0],A.SLOT[id][1]));
 A.startBattle();let n=0;while(S.phase==='battle'&&n++<6000)A.battleStep(.05);ok(S.phase==='result'&&S.foeCounts.hydra===2,'Maximalkampf mit 35 Gegnern endet mit Ergebnisbildschirm');
 A.newRound();S.set.bal='auto';A.startBattle();ok(S.phase!=='battle','Kampf mit leerer Armee startet nicht');
 console.log('Zeichnen');
 const all=['sword','archer','knight','unicorn','wizard','dragon','hero','warchief','orcAxe','orcBow','troll','wolfRider','minotaur','hydra','skeleton','skelArcher','deathKnight','ghost','necromancer','boneDragon','lich','elfGuard','elfArcher','stagRider','dryad','elfMage','ent','elfQueen','shieldBearer','crossbow','templar','lion','priest','griffin','grandMaster','imp','fireThrower','hellhound','flameWitch','summoner','hellDragon','demonLord'];let draw=true;
 try{A.newRound();S.units=all.map((t,i)=>A.mkUnit(t,i<7?'me':'foe',30+i*34,700));for(const an of['idle','walk'])for(const ap of[0,.4,.8]){S.units.forEach(u=>{u.anim=an;u.atk=ap});A.draw()}}catch(e){draw=false;console.log(e)}
 ok(draw,'Alle 42 Figuren lassen sich in allen Animationen zeichnen');
 console.log(`\n${pass} bestanden, ${fail} fehlgeschlagen`);process.exit(fail?1:0);
})();
