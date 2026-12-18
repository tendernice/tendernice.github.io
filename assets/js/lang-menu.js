/* V1.44 language selector */
(()=>{const m=document.querySelector('.lang-menu');if(!m)return;
const b=m.querySelector('.lang-btn');
const set=o=>{m.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o))};
b.addEventListener('click',e=>{e.stopPropagation();set(!m.classList.contains('open'))});
document.addEventListener('click',e=>{if(!m.contains(e.target))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open')){set(false);b.focus()}});
})();
