// Shared by the static page and the dependency-free checks in check-filters.mjs.
const skyFilters = (() => {
  const priority = ['saadkamal/opensky','sourabhsinha396/opendive','EschatiaLabs/localdive'];
  const rank = p => {
    const i = priority.indexOf(p.repo);
    if (i !== -1) return i;
    return p.local === 'Yes' ? 3 : p.guide.role === 'Mac companion' ? 5 : 4;
  };
  const names = new Intl.Collator('en', {sensitivity:'base', numeric:true});
  const platformNames = new Map(['macOS','Windows','Linux','Android','iOS'].map(p=>[p.toLowerCase(),p]));
  platformNames.set('iphone','iOS');
  const belongs = (p,view) => view === 'setup' ? !!p.guide : view === 'featured' ? p.featured : true;
  // A Windows guide may cover a project with builds for several other systems.
  const platforms = (p,view) => view === 'setup' ? [p.guide.platform] : p.platforms;
  const normalize = text => text.trim().replace(/\s+/g,' ');
  const compact = text => text.replace(/[\s._-]+/g,'');
  const defaultOrder = view => view === 'setup' ? 'suggested' : 'stars';

  function search(data, {view='all',query='',platform='',support='',local='',order=defaultOrder(view)}={}) {
    const q = normalize(query).toLowerCase();
    const terms = q.replace(/\blocal models?\b/g,'local').split(' ').filter(Boolean);
    const selected = data.filter(p => {
      if (!belongs(p,view) || (support && support!==p.any) || (local && local!==p.local)) return false;
      const systems=platforms(p,view);
      if (platform && !systems.includes(platform)) return false;
      if (!terms.length) return true;
      const text=[p.name,p.repo,p.lang,p.models,p.note,p.guide?.method,p.guide?.role,p.guide?.build,p.guide?.license].join(' ').toLowerCase();
      // Allow names such as “Open Dive” and “Open-Dive” to match OpenDive,
      // without creating phantom matches across adjacent fields or words.
      const aliases=[p.name,p.repo.split('/')[1],...p.models.split(', ')].map(value=>compact(value.toLowerCase()));
      return terms.every(term => {
        const system = platformNames.get(term) || (q==='mac' ? 'macOS' : '');
        if (system) return systems.includes(system);
        if (term==='local') return p.local==='Yes';
        const key=compact(term);
        return text.includes(term) || (key.length>0 && aliases.includes(key));
      });
    });
    return selected.sort((a,b) => {
      if(order==='asc'||order==='desc') return (order==='asc'?1:-1)*names.compare(a.name,b.name);
      if(order==='suggested' && view==='setup') return rank(a)-rank(b) || b.stars-a.stars;
      return b.stars-a.stars;
    });
  }
  return {search,belongs,platforms,normalize,defaultOrder};
})();

if (typeof module !== 'undefined') module.exports = skyFilters;
