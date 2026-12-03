// Contact form: opens the visitor's email app with the message pre-filled
const form=document.getElementById('f');
if(form){
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const n=document.getElementById('n').value,em=document.getElementById('e').value,m=document.getElementById('m').value;
  location.href='mailto:sanjayramkumar.m@gmail.com?subject='+encodeURIComponent('Hello from '+n)+'&body='+encodeURIComponent(m+'\n\n'+n+' ('+em+')');
 });
}

// Intro: letters pop in, numbers count up
(function(){
 var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

 // Letter-by-letter heading
 document.querySelectorAll('.split').forEach(function(el){
  var text = el.textContent;
  el.setAttribute('aria-label', text);
  el.textContent = '';
  text.split('').forEach(function(ch, i){
   var s = document.createElement('span');
   s.textContent = ch;
   s.setAttribute('aria-hidden', 'true');
   s.style.setProperty('--i', i);
   el.appendChild(s);
  });
 });

 // Count-up numbers (starts from 0 when scrolled into view)
 var nums = document.querySelectorAll('.cnt');
 function run(el){
  var to = +el.dataset.to, suffix = el.dataset.suffix || '', dur = 1600, t0 = null;
  function step(t){
   if(!t0) t0 = t;
   var p = Math.min((t - t0) / dur, 1);
   var e = 1 - Math.pow(1 - p, 3);
   el.textContent = Math.round(to * e) + (p === 1 ? suffix : '');
   if(p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
 }
 if(still || !('IntersectionObserver' in window)) return;
 nums.forEach(function(n){ n.textContent = '0'; });
 var io = new IntersectionObserver(function(entries){
  entries.forEach(function(en){
   if(en.isIntersecting){ run(en.target); io.unobserve(en.target); }
  });
 }, { threshold: 0.6 });
 nums.forEach(function(n){ io.observe(n); });
})();
