/* AZATA shared scripts: sign-up forms (AZATA CRM) and cookie consent (GA4 only after Accept). */
(function(){
const ENDPOINT='https://script.google.com/macros/s/AKfycbyUsA9xibPc6C5TZ2xjpndPHeOVci0pbqg4qMH_YtVQym8W_BqPg6qi3p7KdtyqolNgPg/exec';
const valid=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
window.azBindForms=function(root){
  (root||document).querySelectorAll('form.join').forEach(f=>{
    if(f.dataset.bound)return;f.dataset.bound='1';
    f.addEventListener('submit',async ev=>{
      ev.preventDefault();const m=f.querySelector('.msg'),em=f.email.value.trim();
      if(f.website&&f.website.value)return;
      if(!valid(em)){m.textContent='Please enter a valid email.';return}
      const b=f.querySelector('button');b.disabled=true;
      const src=typeof f.azSource==='function'?f.azSource():f.dataset.src;
      try{
        await fetch(ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded'},
          body:new URLSearchParams({email:em,source:src,page:location.pathname+location.search,lang:navigator.language||''})});
        f.email.value='';m.textContent=f.dataset.ok||'Thank you. You will hear from us first.';
        try{localStorage.setItem('azata_popup',String(Date.now()+3.15e10))}catch(e){}
      }catch(e){m.textContent='Something went wrong. Please try again.'}finally{b.disabled=false}
    });
  });
};
document.addEventListener('DOMContentLoaded',()=>window.azBindForms());

/* cookie consent */
const GA_ID='G-PL1E5KMS5B',CK='azata_consent';
const get=()=>{try{const v=JSON.parse(localStorage.getItem(CK)||'null');return v&&Date.now()<v.until?v.choice:null}catch(e){return null}};
const set=c=>{try{localStorage.setItem(CK,JSON.stringify({choice:c,until:Date.now()+365*864e5}))}catch(e){}};
let loaded=false;
const ga=()=>{if(loaded||!GA_ID)return;loaded=true;const t=document.createElement('script');t.async=true;t.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(t);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA_ID,{anonymize_ip:true})};
const clearGA=()=>{document.cookie.split(';').map(c=>c.trim().split('=')[0]).filter(n=>/^_ga/.test(n)).forEach(n=>{['',location.hostname,'.'+location.hostname.replace(/^www\./,'')].forEach(d=>{document.cookie=n+'=; Max-Age=0; path=/'+(d?'; domain='+d:'')})})};
document.addEventListener('DOMContentLoaded',()=>{
  const ck=document.getElementById('ck');if(!ck)return;
  const done=c=>{set(c);ck.classList.remove('on');if(c==='accepted')ga();else clearGA()};
  ck.querySelector('.acc').addEventListener('click',()=>done('accepted'));
  ck.querySelector('.dec').addEventListener('click',()=>done('declined'));
  const o=document.getElementById('ck-open');if(o)o.addEventListener('click',()=>ck.classList.add('on'));
  const c=get();if(c==='accepted')ga();else if(!c)ck.classList.add('on');
});
})();

