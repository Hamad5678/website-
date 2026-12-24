const b=document.querySelector('.menu'),n=document.querySelector('nav.main');
if(b)b.addEventListener('click',()=>b.setAttribute('aria-expanded',n.classList.toggle('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus()}});

// Booking page: builds the WhatsApp message from the form. Nothing is stored or sent by this site.
const f=document.getElementById('bk');
if(f){
  const go=f.querySelector('#b-go'),err=f.querySelector('#b-err'),need=['b-name','b-prob'].map(i=>document.getElementById(i));
  const build=()=>{
    const lines=[...f.querySelectorAll('[data-l]')].filter(x=>x.value.trim()).map(x=>x.dataset.l+': '+x.value.trim());
    go.href='https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent([f.dataset.hello,...lines].join('\n'));
  };
  f.addEventListener('input',e=>{build();if(e.target.value.trim())e.target.removeAttribute('aria-invalid');if(need.every(x=>x.value.trim()))err.hidden=true});
  go.addEventListener('click',e=>{
    build();
    const miss=need.filter(x=>!x.value.trim());
    need.forEach(x=>x.toggleAttribute('aria-invalid',false));
    if(miss.length){e.preventDefault();miss.forEach(x=>x.setAttribute('aria-invalid','true'));err.hidden=false;miss[0].focus()}
  });
}
