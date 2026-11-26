(() => {
 const button=document.querySelector('[data-copy-review]');if(!button)return;
 button.addEventListener('click',async()=>{const status=document.querySelector('.meeting-share-status');try{await navigator.clipboard.writeText('https://white-sandpiper-603604.hostingersite.com/');status.textContent='Review link copied.';}catch(e){status.textContent='Copy the website address shown above to share the complete plan.';}});
})();
