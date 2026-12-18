const groups=[...document.querySelectorAll('.price-group')];
const links=[...document.querySelectorAll('.category-nav a')];
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
  if(!visible.length)return;
  const target='#'+visible[0].target.id;
  links.forEach(link=>{
   const active=link.getAttribute('href')===target;
   link.classList.toggle('active',active);
   if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
  });
 },{rootMargin:'-10% 0px -65% 0px',threshold:0});
 groups.forEach(group=>observer.observe(group));
}
