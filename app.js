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
let view="all",limit=30,filtered=[];
const url=new URL(location.href);
for(const id of choices) if(url.searchParams.has(id)) {
  $(id).value=url.searchParams.get(id);
  if($(id).selectedIndex===-1)$(id).selectedIndex=0;
}
const listParam=url.searchParams.get('list');
view=listParam==='short'?'featured':listParam==='setup'?'setup':'all';
const guides=projects.filter(p=>p.guide);
for(const [id,count] of [['all',projects.length],['featured',projects.filter(p=>p.featured).length],['setup',guides.length]]) {
  $(id).querySelector('b').textContent=count;
}
const inline=text=>safe(text).replace(/`([^`]+)`/g,'<code>$1</code>');
function instructions(p) {
  const g=p.guide,repo='https://github.com/'+p.repo;
  const link=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+safe(url)+'">'+safe(label)+' ↗</a>';
  const release=g.release?g.release+' · '+g.released:'No public release listed';
  return '<div class="steps"><strong>'+safe(g.build)+'</strong><p>'+safe(p.note)+'</p><ol>'+
    g.steps.map(step=>'<li>'+inline(step)+'</li>').join('')+'</ol>'+
    '<div class="sources">'+link(g.docs,'Setup source')+link(g.releaseURL,release)+link(repo+'/commit/'+g.sha,'Commit · '+g.commit)+'</div>'+
    '<small>'+link(repo,p.repo)+' · '+safe(g.license)+' · Checked Dec 22, 2026</small></div>';
}
function guideCard(p,i){
  const g=p.guide;
  return '<details class="card" '+(i===0?'open':'')+'><summary>'+tile(projects.indexOf(p))+
    '<span class="title"><strong>'+safe(p.name)+'</strong><small>'+safe(p.repo.split('/')[0])+' · '+g.platform+' · '+safe(g.role)+'</small></span>'+
    '<span class="method">'+safe(g.method)+'</span><span class="tag '+p.local+'">'+(p.local==='Yes'?'Local model':'Cloud model')+'</span>'+icon('down')+'</summary>'+instructions(p)+'</details>';
}
function showGuides(active){
  $('guided').hidden=$('instructions').hidden=!active;
  document.querySelector('.table').hidden=active;
  if(!active)return;
  const phone=$('platform').value==='iOS';
  const windows=$('platform').value==='Windows';
  const local=$('local').value==='Yes';
  $('guideHeading').textContent=phone?'What runs on your iPhone?':windows&&local?'Run a local model on Windows':'Choose a model and set it up';
  $('guideSummary').textContent=phone?
    'None of these seven projects documents an on-device iPhone planner. Five control the phone and two connect to a Mac. Check each setup before sharing your display.':
    'For Windows, start with Opensky for a built-in model or OpenDive if you already use Ollama. After setup, test with a blank document and disconnect the network to check which features still work offline.';
  if(phone&&local){
    $('guideSummary').textContent='Running controls on your phone can still involve sending screenshots to a remote model. The seven guides explain which service each project uses.';
  }
  $('instructions').innerHTML=filtered.map(guideCard).join('');
}
function row(p) {
  const owner=safe(p.repo.split('/')[0]),link='https://github.com/'+p.repo;
  const models=p.models.split(', '),shown=models.slice(0,3).join(', ');
  const modelText=shown?safe(shown)+(models.length>3?' +'+(models.length-3):''):'Unknown';
  const note=p.note||'Model compatibility is unconfirmed. Check the repository for supported endpoints and setup requirements.';
  const detail=p.guide?instructions(p):'<p>'+safe(note)+'</p><small>Language · '+safe(p.lang)+' &nbsp; / &nbsp; '+(p.featured?'Shortlist':'Full index')+'</small><a target="_blank" rel="noopener noreferrer" href="'+link+'#readme">'+safe(p.repo)+' ↗</a>';
  return '<tr class="item"><td><a class="project" href="'+link+'" target="_blank" rel="noopener noreferrer">'+tile(projects.indexOf(p))+'<span><strong>'+safe(p.name)+'</strong><small>'+owner+'</small></span></a></td>'+
    '<td><span class="stars">'+icon('star')+p.stars.toLocaleString('en-US')+'</span></td>'+
    '<td class="platforms" data-label="Platforms">'+(p.platforms.join(', ')||'Unknown')+'</td>'+
    '<td data-label="Any model?"><span class="tag '+p.any+'">'+p.any+'</span></td>'+
    '<td class="models" data-label="Models">'+modelText+'</td>'+
    '<td data-label="Local model"><span class="local '+p.local+'">'+(p.local==='Yes'?icon('check'):'')+p.local+'</span></td>'+
    '<td><button class="expand'+(p.guide?' hasGuide':'')+'" aria-expanded="false" aria-label="'+(p.guide?'Setup guide for ':'Model details for ')+safe(p.repo)+'">'+(p.guide?'Setup':'')+icon('down')+'</button></td></tr>'+
    '<tr class="detail" hidden><td colspan="7"><p><strong>'+safe(p.models||'Model support unknown')+'</strong></p>'+detail+'</td></tr>';
}
function render(reset=true) {
  if(reset)limit=30;
  const terms=$('query').value.trim().toLowerCase().split(/\s+/);
  filtered=projects.filter(p=>{
    const corpus=[p.name,p.repo,p.lang,p.models,p.note,...p.platforms,p.guide?.method,p.guide?.role,p.guide?.build,p.platforms.includes("iOS")?"iPhone":""].join(' ').toLowerCase();
    return (view==='all'||(view==='featured'?p.featured:p.guide))&&(!$('support').value||p.any===$('support').value)&&
      (!$('local').value||p.local===$('local').value)&&(!$('platform').value||(view==='setup'?p.guide.platform===$('platform').value:p.platforms.includes($('platform').value)))&&terms.every(t=>corpus.includes(t));
  });
  const order=$('order').value;
  filtered.sort((a,b)=>order==='stars'?b.stars-a.stars:(order==='asc'?1:-1)*a.name.localeCompare(b.name));
  const isSetup=view==='setup';
  const iosLocal=$('platform').value==='iOS'&&$('local').value==='Yes';
  $('empty').querySelector('h2').textContent=iosLocal?'No documented local iPhone planner':'No matching projects';
  $('reset').textContent=iosLocal?'See all iPhone guides':'Reset filters';
  for(const option of $('platform').options)option.hidden=isSetup&&!['','Windows','iOS'].includes(option.value);

  if(isSetup&&order==='stars'){
    const priority=['saadkamal/opensky','sourabhsinha396/opendive','EschatiaLabs/localdive'];
    const rank=p=>priority.includes(p.repo)?priority.indexOf(p.repo):p.local==='Yes'?3:p.guide.role==='Mac companion'?5:4;
    filtered.sort((a,b)=>rank(a)-rank(b));
  }
  $('order').options[0].textContent=isSetup?'Suggested':'Most stars';
  for(const id of ['all','featured','setup'])$(id).setAttribute('aria-pressed',view===id);
  showGuides(isSetup);
  $('rows').innerHTML=isSetup?'':filtered.slice(0,limit).map(row).join('');
  $('results').textContent=filtered.length+' project'+(filtered.length===1?'':'s');
  $('more').hidden=view==='setup'||filtered.length<=limit;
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
  if(view!=='all')url.searchParams.set('list',view==='featured'?'short':'setup');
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
for(const id of ['all','featured','setup'])$(id).onclick=()=>{
  view=id;
  if(view==='setup'&&!['Windows','iOS'].includes($('platform').value))$('platform').value='';
  render();
};
$('clear').onclick=()=>{for(const id of choices)$(id).value=id==='order'?'stars':'';render()};
$('reset').onclick=()=>{
  if($('platform').value==='iOS'&&$('local').value==='Yes'){
    view='setup';$('query').value=$('support').value=$('local').value='';render();
  } else $('clear').click();
};
$('more').onclick=()=>{
  const prior=limit;
  limit+=30;
  $('rows').insertAdjacentHTML('beforeend',filtered.slice(prior,limit).map(row).join(''));
  $('more').hidden=view==='setup'||filtered.length<=limit;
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
  const rows=[['Repository','Stars','Platforms','Any model?','Models and providers','Local inference','Notes','Source','Setup platform','Role','Local setup or provider','Setup steps','Documentation','License','Latest commit checked','Release','Release date','Releases URL'],...filtered.map(p=>[p.repo,p.stars,p.platforms.join(', ')||'Unknown',p.any,p.models||'Unknown',p.local,p.note,'https://github.com/'+p.repo,p.guide?.platform,p.guide?.role,p.guide?.method,p.guide?.steps.join(' '),p.guide?.docs,p.guide?.license,p.guide?.commit,p.guide?.release,p.guide?.released,p.guide?.releaseURL])];
  const file=rows.map(r=>r.map(v=>'"'+String(v??"").replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([file],{type:'text/csv;charset=utf-8'}));
  a.download='skyindex.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
};
render();
