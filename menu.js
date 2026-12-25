// Highlights the menu row for the section on screen, and shows the "Menu" button on phones.
{
const rows=[...document.querySelectorAll('.menu a[href^="#"]')], back=document.getElementById('back');
const secs=rows.map(a=>document.querySelector(a.getAttribute('href')));
function mark(){
  back.hidden=document.querySelector('aside').getBoundingClientRect().bottom>0;
  if(!rows.length)return;
  let on=0;
  secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)on=i});
  if(scrollY>0&&innerHeight+scrollY>=document.documentElement.scrollHeight-4)on=secs.length-1;
  rows.forEach((a,i)=>i===on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
}
addEventListener('scroll',mark,{passive:true});
addEventListener('resize',mark);
mark();
}
