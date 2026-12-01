/* Index filtering only; it never opens, edits or resets a project record. */
(() => {
 'use strict';
 const input=document.getElementById('directory-search'),clear=document.getElementById('directory-clear'),results=document.getElementById('directory-results'),empty=document.getElementById('directory-empty');
 if(!input||!clear||!results||!empty)return;
 const normalize=value=>value.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const sections=[...document.querySelectorAll('[data-directory-section]')];
 const pages=[...document.querySelectorAll('[data-directory-page]')].map(link=>({link,text:normalize(link.textContent+' '+link.dataset.search)}));
 function filter(){
  const terms=normalize(input.value).split(/\s+/).filter(Boolean);let count=0,groups=0;
  pages.forEach(page=>{page.link.hidden=!terms.every(term=>page.text.includes(term));if(!page.link.hidden)count++;});
  sections.forEach(section=>{section.hidden=![...section.querySelectorAll('[data-directory-page]')].some(link=>!link.hidden);if(!section.hidden)groups++;});
  document.querySelectorAll('.directory-jump a').forEach(link=>{const section=document.getElementById(link.hash.slice(1));link.hidden=!!section?.hidden;});
  clear.disabled=input.value.length===0;empty.hidden=count>0;
  results.textContent=count+' '+(count===1?'page':'pages')+(terms.length?' found':'')+' across '+groups+' '+(groups===1?'section':'sections')+'.';
 }
 input.disabled=false;input.addEventListener('input',filter);input.addEventListener('search',filter);
 clear.addEventListener('click',()=>{input.value='';filter();input.focus();});
 filter();
})();
