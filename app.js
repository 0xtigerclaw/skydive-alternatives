'use strict';
const $ = id => document.getElementById(id);
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const safe = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const choices = ['query','platform','support','local','order'];
const badges = [
  ['#e4f1ff','#1562d3','0000000110/0000001111/0000011110/0000111100/0101111000/1111110000/0111100000/0011111000/0000110000'],
  ['#e0f8f5','#078b86','0000110000/0001111000/0011001100/0110110110/1101111011/0001111000/0011001100/0110000110'],
  ['#fff0e5','#f05a24','0001111000/0111111110/1110110111/1100110011/0000000000/0010000100/0001001000/0000110000/0000110000'],
  ['#eeeaff','#7042ca','1111111111/1000000001/1010000001/1001000001/1010011101/1000000001/1111111111/0000110000/0011111100'],
  ['#fceaf3','#bf3571','0000100000/0000100000/0001110001/0011111010/1111111111/0011111000/0001110000/0000100000/0000100000'],
  ['#fff3d8','#b07507','1111111111/1100000011/1101110011/1100000011/1101111011/1100000011/1111111111/0011000000/0010000000'],
  ['#e9f5db','#518118','0010000100/0001001000/0011111100/0111111110/1100110011/1111111111/1011111101/1010000101/0001101100']
];
function tile(index) {
  const [bg,fg,pattern]=badges[index%badges.length];
  const path=pattern.split('/').map((s,y)=>[...s].map((v,x)=>v==='1'?'M'+x+' '+y+'h1v1h-1z':'').join('')).join('');
  return '<span class="tile" style="background:'+bg+'"><svg aria-hidden="true" shape-rendering="crispEdges" viewBox="-1 -1 12 11"><path fill="'+fg+'" d="'+path+'"/></svg></span>';
}
let shortlist=false,limit=30,filtered=[];
const url=new URL(location.href);
for(const id of choices) if(url.searchParams.has(id)) {
  $(id).value=url.searchParams.get(id);
  if($(id).selectedIndex===-1)$(id).selectedIndex=0;
}
shortlist=url.searchParams.get('list')==='short';
function row(p) {
  const owner=safe(p.repo.split('/')[0]),link='https://github.com/'+p.repo;
  const models=p.models.split(', '),shown=models.slice(0,3).join(', ');
  const modelText=shown?safe(shown)+(models.length>3?' +'+(models.length-3):''):'Unknown';
  const note=p.note||'Model compatibility is unconfirmed. Check the repository for supported endpoints and setup requirements.';
  return '<tr class="item"><td><a class="project" href="'+link+'" target="_blank" rel="noopener noreferrer">'+tile(projects.indexOf(p))+'<span><strong>'+safe(p.name)+'</strong><small>'+owner+'</small></span></a></td>'+
    '<td><span class="stars">'+icon('star')+p.stars.toLocaleString('en-US')+'</span></td>'+
    '<td class="platforms" data-label="Platforms">'+(p.platforms.join(', ')||'Unknown')+'</td>'+
    '<td data-label="Any model?"><span class="tag '+p.any+'">'+p.any+'</span></td>'+
    '<td class="models" data-label="Models">'+modelText+'</td>'+
    '<td data-label="Local"><span class="local '+p.local+'">'+(p.local==='Yes'?icon('check'):'')+p.local+'</span></td>'+
    '<td><button class="expand" aria-expanded="false" aria-label="Model details for '+safe(p.repo)+'">'+icon('down')+'</button></td></tr>'+
    '<tr class="detail" hidden><td colspan="7"><p><strong>'+safe(p.models||'Model support unknown')+'</strong></p><p>'+safe(note)+'</p><small>Language · '+safe(p.lang)+' &nbsp; / &nbsp; '+(p.featured?'Shortlist':'Full index')+'</small><a target="_blank" rel="noopener noreferrer" href="'+link+'#readme">'+safe(p.repo)+' ↗</a></td></tr>';
}
function render(reset=true) {
  if(reset)limit=30;
  const terms=$('query').value.trim().toLowerCase().split(/\s+/);
  filtered=projects.filter(p=>{
    const corpus=[p.name,p.repo,p.lang,p.models,p.note,...p.platforms].join(' ').toLowerCase();
    return (!shortlist||p.featured)&&(!$('support').value||p.any===$('support').value)&&
      (!$('local').value||p.local===$('local').value)&&(!$('platform').value||p.platforms.includes($('platform').value))&&terms.every(t=>corpus.includes(t));
  });
  const order=$('order').value;
  filtered.sort((a,b)=>order==='stars'?b.stars-a.stars:(order==='asc'?1:-1)*a.name.localeCompare(b.name));
  $('all').setAttribute('aria-pressed',!shortlist);
  $('featured').setAttribute('aria-pressed',shortlist);
  $('rows').innerHTML=filtered.slice(0,limit).map(row).join('');
  $('results').textContent=filtered.length+' project'+(filtered.length===1?'':'s');
  $('more').hidden=filtered.length<=limit;
  $('more').textContent='Show '+Math.min(30,Math.max(filtered.length-limit,0))+' more';
  $('empty').hidden=!!filtered.length;
  $('csv').disabled=!filtered.length;
  url.search='';
  for(const id of choices){
    const value=$(id).value,active=value&&value!=='stars';
    if(active)url.searchParams.set(id,value);
    $(id).parentElement.classList.toggle('active',!!active&&id!=='query');
  }
  $('clear').hidden=!url.search;
  if(shortlist)url.searchParams.set('list','short');
  if(location.protocol.startsWith('http'))history.replaceState(null,'',url);
}
$('rows').onclick=e=>{
  const tr=e.target.closest('.item');
  if(!tr||e.target.closest('a')||window.getSelection().toString())return;
  const open=tr.classList.toggle('open');
  tr.querySelector('button').setAttribute('aria-expanded',open);
  tr.nextElementSibling.hidden=!open;
};
for(const id of choices)$(id).addEventListener('input',()=>render());
$('all').onclick=()=>{shortlist=false;render()};
$('featured').onclick=()=>{shortlist=true;render()};
$('clear').onclick=$('reset').onclick=()=>{for(const id of choices)$(id).value=id==='order'?'stars':'';render()};
$('more').onclick=()=>{
  const prior=limit;
  limit+=30;
  $('rows').insertAdjacentHTML('beforeend',filtered.slice(prior,limit).map(row).join(''));
  $('more').hidden=filtered.length<=limit;
  $('more').textContent='Show '+Math.max(0,Math.min(30,filtered.length-limit))+' more';
  $('rows').querySelectorAll('a.project')[prior].focus({preventScroll:true});
};
for(const el of document.querySelectorAll('.explain,#guide'))el.onclick=()=>document.querySelector('dialog').showModal();
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.target.closest('input,select,dialog')){
    e.preventDefault();$('query').focus();
  }
});
$('csv').onclick=()=>{
  const rows=[['Repository','Stars','Platforms','Any model?','Models and providers','Local inference','Notes','Source'],...filtered.map(p=>[p.repo,p.stars,p.platforms.join(', ')||'Unknown',p.any,p.models||'Unknown',p.local,p.note,'https://github.com/'+p.repo])];
  const file=rows.map(r=>r.map(v=>'"'+String(v).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([file],{type:'text/csv;charset=utf-8'}));
  a.download='skyindex.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
};
render();
