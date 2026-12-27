import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import models from './models.js';
import {createHash} from 'node:crypto';

const data=readFileSync('projects.js','utf8').trim();
const projects=JSON.parse(data.slice(data.indexOf('['),-1));
const originalCount=257;
const shortlist=projects.filter(p=>p.featured);
assert.equal(new Set(projects.map(p=>p.repo.toLowerCase())).size,projects.length);
for(const p of projects){
  assert.match(p.repo,/^[\w.-]+\/[\w.-]+$/);
  assert.ok(['Yes','Limited','No','Unknown','N/A'].includes(p.any));
  assert.ok(['Yes','No','Unknown','N/A'].includes(p.local));
  assert.ok(p.platforms.every(x=>['macOS','Windows','Linux','Android','iOS'].includes(x)));
  assert.ok(Number.isInteger(p.stars)&&p.stars>=0);
  assert.ok(!p.featured||p.any!=='Unknown');
}
const site='https://0xtigerclaw.github.io/skydive-alternatives/';
const guides=projects.filter(p=>p.guide);
const windows=guides.filter(p=>p.guide.platform==='Windows');
const phones=guides.filter(p=>p.guide.platform==='iOS');
for(const p of guides){
  const g=p.guide;
  assert.ok(p.platforms.includes(g.platform));
  assert.ok(g.steps.length>=2&&g.build&&g.method&&g.license);
  assert.ok(['Yes','No'].includes(p.local));
  assert.ok(g.docs.startsWith('https://github.com/'+p.repo+'/'));
  assert.match(g.sha,/^[a-f0-9]{40}$/);
}
const guideTable=items=>[
  '| Project | Local planner | Model or service | Setup | Release checked |',
  '| --- | --- | --- | --- | --- |',
  ...items.map(p=>{
    const g=p.guide;
    return '| ['+p.name+']('+g.docs+') · '+p.repo.split('/')[0]+' | **'+p.local+'** | '+g.method+' | '+g.build+' | ['+(g.release||'No GitHub release')+']('+g.releaseURL+') |';
  })
].join('\n');
const guideSteps=items=>items.map(p=>{
  const g=p.guide;
  return ['<details>','<summary>'+p.name+' · '+g.role+' · '+g.method+'</summary>','',p.note,'',
    ...g.steps.map((step,i)=>(i+1)+'. '+step),'',
    '[Instructions]('+g.docs+') · [Commit checked '+g.commit+'](https://github.com/'+p.repo+'/commit/'+g.sha+') · '+g.license,'','</details>'].join('\n');
}).join('\n\n');
const table=(items)=>[
  '| GitHub project | Stars | Platforms | Any model? | Models and providers | Local inference |',
  '| --- | ---: | --- | --- | --- | --- |',
  ...items.map(p=>'| ['+p.repo+'](https://github.com/'+p.repo+'#readme) | '+[p.stars.toLocaleString('en-US'),p.platforms.join(', ')||'Unknown','**'+p.any+'**',p.models||'Unknown',p.local].join(' | ')+' |')
].join('\n');
const reviewed=projects.filter(p=>p.checked==='2026-12-23');
const body=`# SkyIndex 🪂

Compare **${projects.length} Skydive alternatives and related projects** by platform, model choice and local inference.

[**Browse the directory**](${site}) · [Bring your own model](${site}?support=Yes) · [Local inference](${site}?local=Yes) · [Full GitHub table](#full-index)

Search by repository, owner or model. Expand a row on the site for compatibility notes. Export the filtered results as CSV or share the filtered URL.

[**SkyBench results**](https://0xtigerclaw.github.io/skybench/) compare ten agent and model combinations on the same five fictional job applications. See accuracy, time and cost per correct form, or [run the benchmark yourself](https://github.com/0xtigerclaw/skybench#test-your-own-agent).

## December 23 review

These ${reviewed.length} projects were checked against their documentation. The local inference filter includes tools that run only part of a workflow locally.

| Project | Local inference | What to know |
| --- | --- | --- |
${reviewed.map(p=>'| ['+p.name+'](https://github.com/'+p.repo+'#readme) | '+p.local+' | '+p.note+' |').join('\n')}

## Computer-Use Models

[Explore ${models.length} model entries](${site}?list=models) · [Local models](${site}?list=models&mode=Local) · [All local-capable projects](${site}?local=Yes)

Each model links to setup instructions and primary sources. Local refers to the listed role. Conditional entries require an extra checkpoint or a compatible runtime. A custom integration requires your own adapter. A model that points at a button still needs a separate agent to manage the task.

| Model | Role | Runs locally | Runtime | Documented agent |
| --- | --- | --- | --- | --- |
${models.map(m=>'| ['+m.name+']('+site+'?list=models&model='+m.id+') | '+m.role+' | '+(m.mode==='Hosted'?'No':m.mode==='Local'?'Yes':'Conditional')+' | '+m.runtimes.join(', ')+' | '+(m.agents.join(', ')||'Custom integration')+' |').join('\n')}

## Windows local setup

[Compare the ${windows.filter(p=>p.local==='Yes').length} Windows guides with local models](${site}?list=setup&platform=Windows&local=Yes) · [All setup guides](${site}?list=setup) · [iPhone options](#iphone-options)

For the simplest install, use **Opensky** and choose **Keep it on this PC**. If you already have Ollama, **OpenDive by sourabhsinha396** lets you select a local vision model. A local planner can still use remote speech or verification. Check every active provider before sharing a screen.

${guideTable(windows)}

Expand a project for setup steps. Try the first request in a blank document and keep the stop control accessible.

${guideSteps(windows)}

## iPhone options

[See iPhone guides](${site}?list=setup&platform=iOS). Five projects control the phone. Pocketdive and Scubadive connect to a Mac. None of these seven documents a fully on-device iPhone planner. Check which service receives screen and voice data before pairing.

${guideTable(phones)}

${guideSteps(phones)}

## What does “Any model?” mean?

| Label | What the project documents |
| --- | --- |
| **Yes** | Broad model choice through a configurable backend, custom agent server or compatible API. Models still have to meet that interface’s requirements. |
| **Limited** | A specific selection of providers, models or agent integrations. |
| **No** | The workflow depends on one service. |
| **Unknown** | Insufficient evidence to classify. |
| **N/A** | A helper, reference or other project without a selectable planner. |

**Local inference** indicates that at least one planning or decision model can run locally. Speech recognition alone does not qualify. Other steps may use a remote service. Check each project's data handling and permissions before granting access to your desktop.

## Shortlist

These ${shortlist.length} projects have individual setup notes on the [interactive shortlist](${site}?list=short). Check the owner when two projects share a name.

${table(shortlist)}

## Full index

Includes experiments, clients, research and companion utilities. Inclusion does not imply endorsement, a particular license or a maintained release.

${table(projects)}

## Sources and limitations

The original ${originalCount} entries and initial comparisons come from [Manuel Paulo’s Awesome Skydive Alternatives](https://github.com/manuelpaulo/awesome-skydive-alternatives) under the [MIT license](CATALOG-LICENSE.txt). This snapshot includes ${projects.length-originalCount} additional repositories. For the ${guides.length} guides, GitHub star counts, most recent default branch commits and public release records were checked on December 22, 2026. Some projects distribute builds outside GitHub. Check current availability before installing. Project links point to their documentation. Star counts are historical. Model labels summarize documentation and project claims, without runtime testing. Provider examples are illustrative. Each project has its own license.

SkyIndex is independent of OpenAI. The pixel icons are decorative, not official project logos. Instrument Sans uses the [SIL Open Font License](fonts/OFL.txt).

## Contribute

For corrections, [open an issue](https://github.com/0xtigerclaw/skydive-alternatives/issues/new) with the repository and a link to the relevant documentation. To update the directory, edit \`projects.js\`, run \`node build-readme.mjs\` and include the regenerated README and index.html in the same pull request. Run this command after editing scripts or styles too. It updates the URLs for changed files. Run \`node check-filters.mjs\` to check filtering and sorting. Open \`index.html\` directly to preview the static site.
`;
writeFileSync('README.md',body);
console.log(projects.length+' projects, '+shortlist.length+' shortlisted.');

// GitHub Pages caches each file independently. Refresh the asset URLs together
// with the directory so a new HTML response cannot pick up stale filters.
const html=readFileSync('index.html','utf8');
const counts={all:projects.length,featured:shortlist.length,setup:guides.length,models:models.length};
const updated=html
  .replace(/Search \d+ Skydive alternatives/, 'Search '+projects.length+' Skydive alternatives')
  .replace(/(<button id="(all|featured|setup|models)"[^>]*>(?:(?!<\/button>).*?)<b>)\d+(?=<\/b>)/g,
    (_,prefix,id)=>prefix+counts[id])
  .replace(/((?:src|href)=")(sponsor\.js|sponsor\.css|analytics\.js|analytics\.css|app\.js|model-view\.js|models\.js|projects\.js|filters\.js|style\.css)(?:\?v=[a-f0-9]+)?"/g,(_,prefix,file)=>{
  const hash=createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,12);
  return prefix+file+'?v='+hash+'"';
});
if(updated!==html)writeFileSync('index.html',updated);
