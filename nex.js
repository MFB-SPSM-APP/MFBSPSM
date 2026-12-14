{const f=i=>{const s=i.getAttribute('src')||'';if(s.endsWith('.webp')&&s.indexOf('poster')<0){i.style.display='';i.src=s.replace(/\.webp$/,'.svg')}};
const all=()=>document.querySelectorAll('img').forEach(f);all();
new MutationObserver(all).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});}
