// Run with node check-filters.mjs. No network or installed dependencies required.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import filters from './filters.js';

const source = readFileSync(new URL('./projects.js',import.meta.url),'utf8');
const projects = JSON.parse(source.slice(source.indexOf('['),source.lastIndexOf(']')+1));
const platforms = ['','macOS','Windows','Linux','Android','iOS'];
const modelOptions = ['','Yes','Limited','No','Unknown','N/A'];
const localOptions = ['','Yes','No','Unknown','N/A'];
const orders = ['stars','asc','desc'];
const names = new Intl.Collator('en',{sensitivity:'base',numeric:true});
const ids = rows=>rows.map(p=>p.repo);
const search = options=>filters.search(projects,options);
let checked=0;
for(const view of ['all','featured','setup']){
  const pool=projects.filter(p=>view==='all'||(view==='featured'?p.featured:p.guide));
  for(const platform of platforms){
    const onPlatform=pool.filter(p=>!platform||(view==='setup'?p.guide.platform===platform:p.platforms.includes(platform)));
    if(platform) assert.deepEqual(ids(search({view,query:platform.toUpperCase()})),ids(search({view,platform})));
    for(const support of modelOptions)for(const local of localOptions){
      const selected=onPlatform.filter(p=>(!support||p.any===support)&&(!local||p.local===local));
      for(const order of view==='setup'?[...orders,'suggested']:orders){
        const criteria={view,platform,support,local,order};
        const result=search(criteria);
        assert.deepEqual(ids(result).sort(),ids(selected).sort(),JSON.stringify(criteria));
        for(let i=1;i<result.length;i++){
          const a=result[i-1],b=result[i];
          if(order==='stars')assert.ok(a.stars>=b.stars);
          if(order==='asc')assert.ok(names.compare(a.name,b.name)<=0);
          if(order==='desc')assert.ok(names.compare(a.name,b.name)>=0);
        }
        checked++;
      }
    }
  }
}
assert.equal(search({view:'setup'})[0].repo,'saadkamal/opensky');
assert.equal(search({view:'setup',order:'stars'})[0].repo,'walidboulanouar/freefall');
assert.equal(search({view:'setup',local:'Yes',platform:'Windows'}).length,8);
assert.equal(search({view:'setup',platform:'iOS'}).length,7);
assert.equal(search({platform:'iOS',local:'Yes'}).length,0);
assert.deepEqual(ids(search({query:'  Local  models  '})),ids(search({local:'Yes'})));
assert.deepEqual(ids(search({query:'iPhone'})),ids(search({platform:'iOS'})));
assert.deepEqual(ids(search({query:'  SaaDKamal  WINDOWS  ollama '})),['saadkamal/opensky']);
assert.deepEqual(ids(search({query:'Opensky',platform:'iOS'})),[]);
assert.deepEqual(ids(search({query:'    '})),ids(search({})));
assert.equal(search({query:'no-project-zzzzzzz'}).length,0);
assert.deepEqual(ids(search({query:'Ollama SaadKamal/Opensky',platform:'Windows',local:'Yes',support:'Yes'})),['saadkamal/opensky']);
assert.ok(search({query:'lmstudio'}).some(p=>p.repo==='saadkamal/opensky'));
assert.ok(search({query:'echo vision 1',platform:'Windows',local:'Yes'}).some(p=>p.repo==='deegolol/echo'));
assert.ok(search({query:'linger-skydive',platform:'macOS',local:'Yes'}).some(p=>p.repo==='simplexai-labs/linger-skydive'));
assert.equal(search({query:'FlashCUA',local:'Yes'}).length,0);
assert.deepEqual(ids(search({query:'SkyCUA',platform:'Linux',support:'Limited',local:'Yes'})),['Accio-org/SkyCUA']);
assert.deepEqual(ids(search({query:'Atlas',platform:'macOS',support:'Yes',local:'Yes'})),['xyrod6/atlas']);
assert.deepEqual(ids(search({query:'Sleight-2B'})),['xyrod6/atlas']);
assert.deepEqual(ids(search({query:'SSS-Sunshine/QwenDive'})),['SSS-Sunshine/QwenDive']);
assert.deepEqual(ids(search({query:'GrandeVx/QwenDive'})),['GrandeVx/QwenDive']);
assert.deepEqual(ids(search({query:'千跃',platform:'macOS',support:'Yes',local:'Yes'})),['SSS-Sunshine/QwenDive']);
assert.equal(search({query:'ironpet',platform:'iOS',local:'Yes'}).length,0);
assert.ok(search({query:'Ollama opensky',platform:'Windows',local:'Yes'}).every(p=>p.repo.toLowerCase().includes('opensky')));
assert.deepEqual(ids(search({view:'setup',platform:'Windows',local:'No'})),['icodehq/icode-dive']);
assert.deepEqual(ids(search({view:'featured',query:'Hover',local:'Yes',support:'Yes'})),['promptadvisers/hover']);
assert.deepEqual(ids(search({query:'Raystep Driver',platform:'macOS',support:'N/A',local:'N/A'})),['raystepai/raystep-driver']);
assert.equal(search({view:'featured',query:'Raystep Driver'}).length,0);
assert.deepEqual(ids(search({query:'Oxidive',platform:'macOS'})),['nhtera/oxidive']);
for(const p of projects)assert.ok(search({query:p.repo}).includes(p),p.repo);
console.log('Passed',checked,'filter and sort combinations,',projects.length,'repository searches and targeted search checks.');

import models from './models.js';
assert.equal(models.length,new Set(models.map(m=>m.id)).size);
for(const model of models){
  assert.match(model.id,/^[a-z0-9-]+$/);
  assert.ok(['Local','Conditional','Hosted'].includes(model.mode));
  assert.ok(model.steps.length>=2&&model.runtimes.length&&model.memory&&model.score);
  assert.ok(Object.keys(model.links).length>=2);
  assert.ok(Object.values(model.links).every(url=>new URL(url).protocol==='https:'));
}
assert.ok(models.find(m=>m.id==='dexter').agents.includes('Freefall'));
assert.ok(models.find(m=>m.id==='echo-vision-1').agents.includes('Echo'));
assert.ok(models.find(m=>m.id==='skycua-27b'&&m.mode==='Local').agents.includes('SkyCUA'));
assert.ok(models.some(m=>m.id==='sleight-2b'&&m.mode==='Local'&&m.agents.includes('Atlas')&&m.runtimes.includes('MLX')));
assert.equal(models.find(m=>m.id==='deskforge').agents.length,0);
assert.equal(models.find(m=>m.id==='deskforge-gguf').mode,'Conditional');
console.log('Checked metadata and source links for',models.length,'models.');
