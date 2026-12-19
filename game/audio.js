const AU={ctx:null,sg:null};
function actx(){if(!AU.ctx){try{AU.ctx=new (window.AudioContext||window.webkitAudioContext)();AU.sg=AU.ctx.createGain();AU.sg.connect(AU.ctx.destination);sfxVol()}catch(e){}}return AU.ctx}
function sfxVol(){if(AU.sg)AU.sg.gain.value=S.mute?0:S.vs}
function tone(f,d,type,v,f2){const c=actx();if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v||.2,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AU.sg);o.start(t);o.stop(t+d+.02)}
function noise(d,v,hp){const c=actx();if(!c)return;const n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='highpass';f.frequency.value=hp||500;g.gain.value=v||.3;s.connect(f);f.connect(g);g.connect(AU.sg);s.start()}
// Ascending pentatonic notes make each step of the streak audible.
const streakNotes=[0,2,4,7,9,12,14,16,19,21];
function streakPitch(combo){
  return 392*2**(streakNotes[Math.min(10,Math.max(1,combo))-1]/12);
}
function playPerfect(){
  const pitch=streakPitch(R.v);
  tone(pitch,.155,'sine',.22);
  tone(pitch*1.5,.09,'sine',.075);
}
const SFX={tap:()=>tone(520,.07,'triangle',.14,300),perfect:playPerfect,good:()=>tone(440,.1,'sine',.15),buy:()=>{tone(660,.08,'square',.09);setTimeout(()=>tone(990,.12,'square',.09),70)},err:()=>tone(160,.2,'sawtooth',.13,90),coin:()=>{tone(1200,.06,'square',.05);setTimeout(()=>tone(1600,.1,'square',.05),50)},nug:()=>{tone(700,.1,'triangle',.2);setTimeout(()=>tone(1050,.2,'triangle',.2),90)},cas:()=>{noise(.5,.3,300);[500,700,900,1200].forEach((f,i)=>setTimeout(()=>tone(f,.25,'triangle',.2),i*70))},boom:()=>{noise(.7,.5,150);tone(90,.6,'sine',.45,30)},claim:()=>{[600,800,1000].forEach((f,i)=>setTimeout(()=>tone(f,.15,'sine',.2),i*80))},open:()=>tone(500,.08,'sine',.12,800),close:()=>tone(700,.08,'sine',.12,400),rune:()=>{[400,600,800,1200,1600].forEach((f,i)=>setTimeout(()=>tone(f,.3,'sine',.18),i*90))},hit:()=>noise(.05,.07,2500)};
function sfx(n){if(!AU.ctx||paused||S.mute||!S.vs)return;try{if(SFX[n])SFX[n]()}catch(e){}}
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('rg',1);r.onupgradeneeded=()=>r.result.createObjectStore('tr',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function idbAll(){try{const d=await idb();return await new Promise(res=>{const q=d.transaction('tr').objectStore('tr').getAll();q.onsuccess=()=>res(q.result||[]);q.onerror=()=>res([])})}catch(e){return []}}
async function idbPut(o){try{const d=await idb();return await new Promise(res=>{const t=d.transaction('tr','readwrite');t.objectStore('tr').put(o);t.oncomplete=()=>res(1);t.onerror=()=>res(0)})}catch(e){return 0}}
async function idbDel(id){try{const d=await idb();return await new Promise(res=>{const t=d.transaction('tr','readwrite');t.objectStore('tr').delete(id);t.oncomplete=()=>res(1);t.onerror=()=>res(0)})}catch(e){return 0}}
let CUST=[],curTr=0;const MU=new Audio();MU.preload='none';
const trackList=()=>SYS.concat(CUST);
function trackUrl(t){return t.u||(t.url||(t.url=URL.createObjectURL(t.b)))}
function playAudio(){
  if(paused||S.mute||!S.vm||!MU.src||!MU.paused)return;
  MU._on=1;
  const source=MU.src;
  MU.play().catch(()=>{if(source===MU.src)MU._on=0});
}
function playTr(i){
  const tracks=trackList();
  curTr=(i%tracks.length+tracks.length)%tracks.length;
  S.trk=curTr;
  MU.src=trackUrl(tracks[curTr]);
  setVol();
  playAudio();
}
MU.onended=()=>playTr(curTr+1);
function unlockAudio(){
  if(paused||S.mute)return;
  if(S.vm){
    if(!MU.src)playTr(S.trk||0);
    else playAudio();
  }
  if(S.vs){
    const context=actx();
    if(context?.state==='suspended'||context?.state==='interrupted')context.resume().catch(()=>{});
  }
}
function pauseAudio(){
  MU.pause();
  AU.ctx?.suspend().catch(()=>{});
}
function resumeAudio(){
  if(MU.src||AU.ctx)unlockAudio();
}
function setVol(){
  MU.muted=!!S.mute||!S.vm;
  MU.volume=S.mute?0:S.vm;
  if(MU.muted)MU.pause();
  else playAudio();
  sfxVol();
}
async function loadCust(){CUST=(await idbAll()).map(o=>({id:o.id,n:o.n,b:o.b}))}
async function addCust(f){if(CUST.length>=3)return false;const o={id:'c'+Date.now(),n:(f.name.split('.').slice(0,-1).join('.')||f.name).slice(0,28),b:f};if(!(await idbPut(o)))return false;CUST.push(o);return true}
async function delCust(id){
  const item=CUST.find(t=>t.id===id),playing=trackList()[curTr];
  if(!item||!await idbDel(id))return;
  CUST=CUST.filter(t=>t!==item);
  if(item.url)URL.revokeObjectURL(item.url);
  if(playing===item)playTr(0);
  else curTr=S.trk=trackList().indexOf(playing);
}
