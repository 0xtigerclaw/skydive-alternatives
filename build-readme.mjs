import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';

const data=readFileSync('projects.js','utf8').trim();
const projects=JSON.parse(data.slice(data.indexOf('['),-1));
const shortlist=projects.filter(p=>p.featured);
assert.equal(new Set(projects.map(p=>p.repo.toLowerCase())).size,projects.length);
for(const p of projects){
  assert.match(p.repo,/^[\w.-]+\/[\w.-]+$/);
  assert.ok(['Yes','Limited','No','Unknown','N/A'].includes(p.any));
  assert.ok(['Yes','No','Unknown','N/A'].includes(p.local));
  assert.ok(p.platforms.every(x=>['macOS','Windows','Linux','Android'].includes(x)));
  assert.ok(Number.isInteger(p.stars)&&p.stars>=0);
  assert.ok(!p.featured||p.any!=='Unknown');
}
const site='https://0xtigerclaw.github.io/skydive-alternatives/';
const table=(items)=>[
  '| GitHub project | Stars | Platforms | Any model? | Models and providers | Local inference |',
  '| --- | ---: | --- | --- | --- | --- |',
  ...items.map(p=>'| ['+p.repo+'](https://github.com/'+p.repo+'#readme) | '+[p.stars.toLocaleString('en-US'),p.platforms.join(', ')||'Unknown','**'+p.any+'**',p.models||'Unknown',p.local].join(' | ')+' |')
].join('\n');
const body=`# SkyIndex 🪂

Compare **${projects.length} Skydive alternatives and related projects** by platform, model choice and local inference.

[**Browse the directory**](${site}) · [Bring your own model](${site}?support=Yes) · [Local inference](${site}?local=Yes) · [Full GitHub table](#full-index)

Search by repository, owner or model. Expand a row on the site for compatibility notes. Export the filtered results as CSV or share the filtered URL.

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

The repository list, star counts and initial comparisons come from [Manuel Paulo’s Awesome Skydive Alternatives](https://github.com/manuelpaulo/awesome-skydive-alternatives) under the [MIT license](CATALOG-LICENSE.txt). This snapshot uses the December 2026 index. Project links point to their documentation. Star counts are historical. Model labels summarize documentation and project claims, without runtime testing. Provider examples are illustrative. Each project has its own license.

SkyIndex is independent of OpenAI. The pixel icons are decorative, not official project logos. Instrument Sans uses the [SIL Open Font License](fonts/OFL.txt).

## Contribute

For corrections, [open an issue](https://github.com/0xtigerclaw/skydive-alternatives/issues/new) with the repository and a link to the relevant documentation. To update the directory, edit \`projects.js\`, run \`node build-readme.mjs\` and include the updated README in the same pull request. Open \`index.html\` directly to preview the static site.
`;
writeFileSync('README.md',body);
console.log(projects.length+' projects, '+shortlist.length+' shortlisted.');
