// Fill these in once the payment account exists. Empty = the button says "coming soon".
const PAY={estimate:'',widget:'',review:'',pack:''};
const BASE='https://atlas-studio-web.github.io/demolar/tools/';
const $=i=>document.getElementById(i), FRAMED=self!==top;
const money=n=>(+n||0).toLocaleString('en-US',{style:'currency',currency:'USD'});
document.querySelectorAll('[data-pay]').forEach(b=>{const u=PAY[b.dataset.pay];if(u)b.href=u;else{b.removeAttribute('href');b.setAttribute('aria-disabled','true');b.style.opacity=.65;b.textContent+=' (coming soon)'}});
document.querySelectorAll('[data-print]').forEach(b=>b.onclick=()=>{if(FRAMED&&$('msg'))$('msg').textContent='Printing works on the live site. This preview cannot open the print window.';else print()});
// Remembers every field with an id, plus optional extra state (rows).
function keep(key,draw,extra){
  const F=[...document.querySelectorAll('form [id]')].filter(e=>'value' in e&&e.tagName!=='BUTTON');
  const get=()=>({f:Object.fromEntries(F.map(e=>[e.id,e.value])),x:extra?.get()});
  const put=s=>{if(!s)return;F.forEach(e=>{if(s.f&&e.id in s.f)e.value=s.f[e.id]});if(s.x)extra?.set(s.x)};
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(get()))}catch{}};
  const start=d=>{let s=d&&d.f?d:null;if(!s)try{s=JSON.parse(localStorage.getItem(key))}catch{}put(s);draw()};
  document.addEventListener('input',()=>{draw();save()});
  const h=window.claude?.hot;h?.snapshot?.(get);h?.ready?h.ready(start):start(h?.data);
  return save;
}
