(function(){
  const checkoutUrl = (window.STORE_CONFIG && window.STORE_CONFIG.checkoutUrl || '').trim();
  document.querySelectorAll('[data-buy]').forEach(a=>{a.href = checkoutUrl || 'checkout.html'; if(checkoutUrl){a.rel='noopener noreferrer';}});
  const slider=document.getElementById('page-slider');
  if(slider){document.querySelectorAll('[data-scroll]').forEach(btn=>{btn.addEventListener('click',()=>{const direction=btn.dataset.scroll==='next'?1:-1;slider.scrollBy({left:direction*460,behavior:'smooth'});});});}
  const modal=document.getElementById('lightbox');
  if(modal){const previewImg=document.getElementById('lightbox-image');const caption=document.getElementById('lightbox-caption');const close=modal.querySelector('.lightbox-close');let lastFocus;
    function closeModal(){modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';if(lastFocus)lastFocus.focus();}
    document.querySelectorAll('[data-lightbox]').forEach(button=>button.addEventListener('click',()=>{lastFocus=document.activeElement;previewImg.src=button.dataset.lightbox;previewImg.alt=button.querySelector('img')?.alt||'Page preview';caption.textContent=button.dataset.title||'Inside the guide';modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';close.focus();}));
    close.addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('is-open'))closeModal();});
  }
  const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
})();
