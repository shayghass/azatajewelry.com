/* header v2: mega menus (hover on desktop, click/keyboard toggles) + mobile drawer */
(function(){
  const dds=[...document.querySelectorAll('header.hd .dd')];
  const closeAll=x=>dds.forEach(d=>{if(d!==x){d.classList.remove('open');d.querySelector('.ddb').setAttribute('aria-expanded','false')}});
  dds.forEach(d=>{const b=d.querySelector('.ddb');
    d.addEventListener('mouseenter',()=>b.setAttribute('aria-expanded','true'));
    d.addEventListener('mouseleave',()=>{d.classList.remove('open');b.setAttribute('aria-expanded','false')});
    b.addEventListener('click',e=>{if(matchMedia('(hover:none)').matches&&!d.classList.contains('open')){e.preventDefault();closeAll(d);d.classList.add('open');b.setAttribute('aria-expanded','true')}});
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();if(document.activeElement)document.activeElement.blur&&document.activeElement.closest('.mega')&&document.activeElement.blur()}});
  document.addEventListener('click',e=>{if(!e.target.closest('.dd'))closeAll()});
  const dr=document.getElementById('drawer'),bu=document.querySelector('.burger');
  if(dr&&bu){
    const open=()=>{dr.hidden=false;bu.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';dr.querySelector('.dx').focus()};
    const close=()=>{dr.hidden=true;bu.setAttribute('aria-expanded','false');document.body.style.overflow='';bu.focus()};
    bu.addEventListener('click',open);
    dr.querySelector('.dx').addEventListener('click',close);
    dr.addEventListener('click',e=>{if(e.target===dr||e.target.closest('.dpanel a'))close()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dr.hidden)close()});
  }
})();
