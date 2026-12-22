'use strict';

function createModelPage(){
  const fields=['mq','role','runtime','agent','mode'];
  const params={mq:'query',role:'role',runtime:'runtime',agent:'agent',mode:'mode'};
  const compact=s=>s.toLowerCase().replace(/[\s._-]/g,'');
  let selected='',matches=[];
  for(const [field,key] of [['role','role'],['runtime','runtimes'],['agent','agents']]){
    const values=[...new Set(computerModels.flatMap(m=>m[key]))].sort((a,b)=>a.localeCompare(b));
    for(const value of values)$(field).add(new Option(value,value));
  }
  function read(search){
    selected=computerModels.find(m=>m.id===search.get('model'))?.id||'';
    for(const field of fields){
      let value=search.get(params[field])?.trim()||'';
      if(field==='mode'&&!value&&search.get('local')?.toLowerCase()==='yes')value='Local';
      $(field).value=field==='mq'?value:Array.from($(field).options).find(o=>o.value.toLowerCase()===value.toLowerCase())?.value||'';
    }
  }
  function card(m){
    const tags={Local:'Yes',Conditional:'Limited',Hosted:'No'};
    const sources=Object.entries(m.links).map(([label,url])=>'<a href="'+safe(url)+'" target="_blank" rel="noopener noreferrer">'+safe(label)+' ↗</a>').join('');
    const agents=m.agents.join(', ')||'Custom integration';
    return '<details class="modelCard" data-id="'+m.id+'" '+(selected===m.id?'open':'')+'>'+
      '<summary><span class="modelTitle"><strong>'+safe(m.name)+'</strong><small>'+safe(m.role)+' · '+safe(m.size)+'</small></span>'+
      '<span class="tag '+tags[m.mode]+'">'+m.mode+'</span>'+
      '<span class="modelSupport"><small>Runtime</small>'+safe(m.runtimes.join(', '))+'</span>'+
      '<span class="modelAgents"><small>'+(m.agents.length?'Documented agents':'Agent support')+'</small>'+safe(agents)+'</span>'+
      '<span class="setupButton">Setup '+icon('down')+'</span></summary>'+
      '<div class="steps"><p>'+safe(m.description)+'</p><p><strong>Hardware</strong> · '+safe(m.memory)+'</p>'+
      '<h3>'+(m.mode==='Hosted'?'Connect the service':'Local setup')+'</h3><ol>'+m.steps.map(s=>'<li>'+inline(s)+'</li>').join('')+'</ol>'+
      '<p class="evidence"><strong>Evaluation</strong> · '+safe(m.score)+'</p>'+
      '<div class="sources">'+sources+'<a href="?list=models&amp;model='+m.id+'">Link to this model ↗</a></div></div></details>';
  }
  function render(){
    const terms=skyFilters.normalize($('mq').value).split(' ').map(compact).filter(Boolean);
    const agent=$('agent').value;
    matches=computerModels.filter(m=>{
      if($('mode').value&&$('mode').value!==m.mode)return false;
      if($('role').value&&$('role').value!==m.role)return false;
      if($('runtime').value&&!m.runtimes.includes($('runtime').value))return false;
      if(agent==='custom'?m.agents.length:agent==='documented'?!m.agents.length:agent&&!m.agents.includes(agent))return false;
      const words=[m.name,m.role,m.mode,m.size,...m.agents,...m.runtimes,m.id,...Object.values(m.links)].map(compact);
      return terms.every(t=>words.some(w=>w.includes(t)));
    });
    if(selected&&!matches.some(m=>m.id===selected))selected='';
    if(selected)matches.sort((a,b)=>Number(b.id===selected)-Number(a.id===selected));
    $('modelRows').innerHTML=matches.map(card).join('');
    $('modelCount').textContent=matches.length+' model'+(matches.length===1?'':'s');
    $('modelEmpty').hidden=!!matches.length;
    $('csv').disabled=!matches.length;
    $('localModels').setAttribute('aria-pressed',$('mode').value==='Local');
    const url=new URL(location.href);
    url.search='?list=models';
    for(const field of fields){
      const value=skyFilters.normalize($(field).value);
      if(value)url.searchParams.set(params[field],value);
      $(field).parentElement.classList.toggle('active',!!value&&field!=='mq');
    }
    if(selected)url.searchParams.set('model',selected);
    $('modelClear').hidden=url.search==='?list=models';
    if(url.href!==location.href&&location.protocol.startsWith('http'))history.replaceState(null,'',url);
  }
  function refresh(){selected='';render()}
  for(const field of fields)$(field).addEventListener(field==='mq'?'input':'change',refresh);
  $('modelReset').onclick=$('modelClear').onclick=()=>{read(new URLSearchParams());render();$('mq').focus({preventScroll:true})};
  $('localModels').onclick=()=>{$('mode').value=$('mode').value==='Local'?'':'Local';refresh()};
  function exportCSV(){
    saveCSV([['Model','Role','Availability','Size','Hardware','Runtime','Documented agents','Compatibility','Setup','Evaluation','Sources'],
      ...matches.map(m=>[m.name,m.role,m.mode,m.size,m.memory,m.runtimes.join(', '),m.agents.join(', ')||'Custom integration',m.description,m.steps.join('\n'),m.score,Object.values(m.links).join(' ')])],'skyindex-models.csv');
  }
  return {read,render,exportCSV};
}
