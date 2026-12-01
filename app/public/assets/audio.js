/* Listening preferences only. No changes to customer, staff or proposal records. */
(() => {
 'use strict';
 const key='ns-audio-listening-v1',cards=[...document.querySelectorAll('[data-audio-card]')];let saved={},storageOK=true;
 try{const data=JSON.parse(localStorage.getItem(key)||'{}');if(data&&typeof data==='object'&&!Array.isArray(data))saved=data;}catch(e){storageOK=false;}
 const format=seconds=>{const n=Math.max(0,Math.floor(Number(seconds)||0));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');};
 const write=()=>{try{localStorage.setItem(key,JSON.stringify(saved));}catch(e){storageOK=false;}};
 const players=[];
 cards.forEach(card=>{
  const id=card.dataset.audioCard,audio=card.querySelector('audio'),speed=card.querySelector('[data-speed]'),position=card.querySelector('[data-position]'),error=card.querySelector('[data-error]');
  const previous=saved[id]&&typeof saved[id]==='object'?saved[id]:{},rates=[.75,1,1.25,1.5,2];let lastSaved=0,restored=false;
  const rate=rates.includes(Number(previous.rate))?Number(previous.rate):1;speed.value=String(rate);audio.playbackRate=rate;
  function updatePosition(){position.textContent=storageOK?(saved[id]?.completed?'Finished. Use the player or Start over to listen again.':audio.currentTime>=1?'Listening position saved at '+format(audio.currentTime)+' on this device.':'Your listening position saves on this device.'):'Browser storage is unavailable. Playback works, but your position will not be saved.';}
  function persist(completed=false){saved[id]={time:completed?0:Number(audio.currentTime)||0,rate:audio.playbackRate,completed};write();updatePosition();}
  function restore(){if(restored)return;restored=true;card.querySelectorAll('[data-skip]').forEach(b=>b.disabled=false);const t=Number(previous.time);if(Number.isFinite(t)&&t>0&&Number.isFinite(audio.duration)&&t<audio.duration-2)audio.currentTime=t;updatePosition();}
  if(audio.readyState>=1)restore();else audio.addEventListener('loadedmetadata',restore,{once:true});
  audio.addEventListener('play',()=>{players.forEach(p=>{if(p!==audio&&!p.paused)p.pause();});if(saved[id])saved[id].completed=false;error.textContent='';});
  audio.addEventListener('timeupdate',()=>{if(Math.abs(audio.currentTime-lastSaved)>=5){lastSaved=audio.currentTime;persist();}});
  audio.addEventListener('pause',()=>{if(restored&&!audio.ended)persist();});
  audio.addEventListener('ended',()=>persist(true));
  audio.addEventListener('error',()=>{error.textContent='The recording could not load. Reload this page to try again.';});
  speed.addEventListener('change',()=>{audio.playbackRate=Number(speed.value);persist();});
  card.querySelectorAll('[data-skip]').forEach(button=>button.addEventListener('click',()=>{if(!Number.isFinite(audio.duration))return;audio.currentTime=Math.max(0,Math.min(audio.duration,audio.currentTime+Number(button.dataset.skip)));persist();}));
  card.querySelector('[data-restart]').addEventListener('click',()=>{if(restored)audio.currentTime=0;persist();});
  window.addEventListener('pagehide',()=>{if(restored&&!audio.ended)persist();});
  players.push(audio);
 });
})();
