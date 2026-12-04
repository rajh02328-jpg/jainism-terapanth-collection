const menu=document.querySelector('.menu');
const links=document.querySelector('.navlinks');
if(menu&&links){menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))})}
document.querySelectorAll('.collection-card img').forEach(image=>image.addEventListener('error',()=>{image.hidden=true;image.closest('.collection-card')?.classList.add('no-cover')},{once:true}));
