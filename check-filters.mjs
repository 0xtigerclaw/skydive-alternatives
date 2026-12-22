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
assert.ok(search({query:'Ollama opensky',platform:'Windows',local:'Yes'}).every(p=>p.repo.toLowerCase().includes('opensky')));
assert.deepEqual(ids(search({view:'setup',platform:'Windows',local:'No'})),['icodehq/icode-dive']);
for(const p of projects)assert.ok(search({query:p.repo}).includes(p),p.repo);
console.log('Passed',checked,'filter and sort combinations,',projects.length,'repository searches and targeted search checks.');
