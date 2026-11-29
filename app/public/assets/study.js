/* Study-only state. No customer, dispatch, permit or staff data is read or changed. */
(() => {
 'use strict';
 document.addEventListener('DOMContentLoaded',()=>{const bar=document.querySelector('.ns-review-nav');if(!bar)return;const update=()=>document.documentElement.style.setProperty('--study-nav-top',Math.ceil(bar.getBoundingClientRect().height)+'px');update();if(window.ResizeObserver)new ResizeObserver(update).observe(bar);});
 const key='ns-learning-v1';let saved={setup:[],review:[]},persistent=true;
 try{const x=JSON.parse(localStorage.getItem(key)||'{}');if(x&&typeof x==='object')saved={setup:Array.isArray(x.setup)?x.setup:[],review:Array.isArray(x.review)?x.review:[]};}catch(e){persistent=false;}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(saved));}catch(e){persistent=false;}if(!persistent){const el=document.getElementById('study-storage');if(el)el.textContent='Browser storage is unavailable. Review marks work for this session only.';}};
 const setup=[...document.querySelectorAll('[data-setup]')];
 const setupProgress=()=>{const e=document.getElementById('setup-progress');if(e)e.textContent=setup.filter(x=>x.checked).length+' of 10 completed · '+(persistent?'Saved on this device':'Session only: browser storage unavailable');};
 setup.forEach(x=>{x.checked=saved.setup.includes(x.dataset.setup);x.addEventListener('change',()=>{saved.setup=setup.filter(x=>x.checked).map(x=>x.dataset.setup);save();setupProgress();});});setupProgress();
 const cards=[...document.querySelectorAll('.study-question')],topic=document.getElementById('question-topic'),search=document.getElementById('question-search');
 function filter(){if(!topic)return;let count=0;const term=search.value.trim().toLowerCase();cards.forEach(c=>{const checked=c.querySelector('[data-review]').checked;const matches=(topic.value==='all'||topic.value===c.dataset.topic||(topic.value==='review'&&checked))&&(!term||c.textContent.toLowerCase().includes(term));c.hidden=!matches;if(matches)count++;});document.getElementById('question-count').textContent=count+' of 58 questions shown · '+saved.review.length+' marked for review';}
 cards.forEach(c=>{const input=c.querySelector('[data-review]');input.checked=saved.review.includes(input.dataset.review);input.addEventListener('change',()=>{saved.review=cards.map(x=>x.querySelector('[data-review]')).filter(x=>x.checked).map(x=>x.dataset.review);save();filter();});});
 topic?.addEventListener('change',filter);search?.addEventListener('input',filter);filter();
 document.getElementById('close-answers')?.addEventListener('click',()=>{document.querySelectorAll('.answer-toggle').forEach(x=>{x.open=false;});});
 const data=window.NS_STUDY_QUESTIONS||[];let pos=0;const prompt=document.getElementById('flash-prompt'),answer=document.getElementById('flash-answer'),button=document.getElementById('flash-reveal');
 function renderFlash(){if(!data.length||!prompt)return;prompt.textContent=data[pos].prompt;answer.textContent=document.querySelector('#q'+data[pos].number+' .study-answer')?.textContent||data[pos].answer+' — '+data[pos].cite;answer.hidden=true;button.textContent='Show answer';button.setAttribute('aria-expanded','false');document.getElementById('flash-position').textContent='Question '+(pos+1)+' of '+data.length;}
 button?.addEventListener('click',()=>{answer.hidden=!answer.hidden;button.setAttribute('aria-expanded',String(!answer.hidden));button.textContent=answer.hidden?'Show answer':'Hide answer';});
 document.getElementById('flash-prev')?.addEventListener('click',()=>{pos=(pos-1+data.length)%data.length;renderFlash();});document.getElementById('flash-next')?.addEventListener('click',()=>{pos=(pos+1)%data.length;renderFlash();});renderFlash();
 if(location.hash&&/^#q\d+$/.test(location.hash)){const card=document.getElementById(location.hash.slice(1));card?.scrollIntoView();}
})();
