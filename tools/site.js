const MAIL='onurdurtas.studio@gmail.com';
const ORDER={estimate:['Estimate maker without the footer line','$19 once'],review:['Review cards without the footer line','$9 once'],widget:['Instant roof quote','$15 a month'],menu:['Service price menu','$15 a month'],pack:['Contractor office pack (Excel)','$24 once']};
const BASE='https://atlas-studio-web.github.io/demolar/tools/';
const $=i=>document.getElementById(i), FRAMED=self!==top;
const money=n=>(+n||0).toLocaleString('en-US',{style:'currency',currency:'USD'});
document.querySelectorAll('[data-pay]').forEach(b=>{const o=ORDER[b.dataset.pay];b.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Order: '+o[0])+'&body='+encodeURIComponent('Hi, I would like to order: '+o[0]+' ('+o[1]+').\n\nMy name:\nMy company:\n');b.insertAdjacentHTML('afterend','<span class="note" style="align-self:center">Or write to '+MAIL+'</span>')});
document.querySelectorAll('[data-print]').forEach(b=>b.onclick=()=>{if(FRAMED&&$('msg'))$('msg').textContent='Printing works on the live site. This preview cannot open the print window.';else print()});
// Remembers every field with an id, plus optional extra state (rows).
function keep(key,draw,extra){
  const F=[...document.querySelectorAll('form [id]')].filter(e=>'value' in e&&e.tagName!=='BUTTON');
  const get=()=>({f:Object.fromEntries(F.map(e=>[e.id,e.value])),x:extra?.get()});
  const put=s=>{if(!s)return;F.forEach(e=>{if(s.f&&e.id in s.f)e.value=s.f[e.id]});if(s.x)extra?.set(s.x)};
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(get()))}catch{}};
  const start=d=>{let s=d&&d.f?d:null;if(!s)try{s=JSON.parse(localStorage.getItem(key))}catch{}put(s);draw()};
  document.addEventListener('input',e=>{if(e.target.closest('form')){draw();save()}});
  const h=window.claude?.hot;h?.snapshot?.(get);h?.ready?h.ready(start):start(h?.data);
  return save;
}
