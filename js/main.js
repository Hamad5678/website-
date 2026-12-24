const b=document.querySelector('.menu'),n=document.querySelector('nav.main');
if(b)b.addEventListener('click',()=>b.setAttribute('aria-expanded',n.classList.toggle('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus()}});
