// Contact form: opens the visitor's email app with the message pre-filled
const form=document.getElementById('f');
if(form){
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const n=document.getElementById('n').value,em=document.getElementById('e').value,m=document.getElementById('m').value;
  location.href='mailto:sanjayramkumar.m@gmail.com?subject='+encodeURIComponent('Hello from '+n)+'&body='+encodeURIComponent(m+'\n\n'+n+' ('+em+')');
 });
}
