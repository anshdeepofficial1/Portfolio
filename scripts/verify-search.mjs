import assert from 'node:assert/strict';
const base=(process.env.TEST_URL||'http://127.0.0.1:3000').replace(/\/$/,'');
const canonical='https://anshdeepofficial1.tech';
const ua='OAI-SearchBot';
async function get(path){
  const response=await fetch(base+path,{headers:{'User-Agent':ua},signal:AbortSignal.timeout(15000)});
  assert.equal(response.status,200,path+' must be publicly accessible');
  assert(!/noindex/i.test(response.headers.get('x-robots-tag')||''),path+' is blocked from indexing');
  return response.text();
}
const robots=await get('/robots.txt');
assert.match(robots,/User-Agent:\s*OAI-SearchBot/i);
assert.match(robots,/User-Agent:\s*OAI-SearchBot\s*\nAllow:\s*\//i);
assert(robots.includes(canonical+'/sitemap.xml'));
const sitemap=await get('/sitemap.xml');
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const nonProducts=new Set(['/','/work','/about','/contact','/resume/coding','/editing/resume','/editing','/work/portfolio']);
const projects=urls.filter(u=>u.startsWith(canonical+'/')&&!nonProducts.has(new URL(u).pathname));
assert.equal(projects.length,13,'Expected exactly 13 curated public products in sitemap');
assert(projects.includes(canonical+'/AniDash'),'Missing short /AniDash route');
assert(projects.includes(canonical+'/AniDash-Go'),'Missing AniDash Go route');
assert(projects.includes(canonical+'/ZYLO-Web'),'Missing ZYLO Web route');
assert(projects.includes(canonical+'/ZYLO'),'Missing ZYLO Android route');
assert(!urls.some(u=>/copycloud-app|nova|pitchcraft|socialboost-app|profile/i.test(u)),'Unpublished or duplicate project leaked into sitemap');
for(const path of ['/about','/','/editing','/work'])assert(urls.includes(canonical+path),path+' missing in sitemap');
function data(html){return [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));}
function hasCanonical(html, target){
  const expected=new URL(target);
  const tags=[...html.matchAll(/<link\b[^>]*>/gi)].map(m=>m[0]);
  return tags.some(tag=>{
    const rel=tag.match(/\brel=["']([^"']+)["']/i)?.[1]||'';
    const href=tag.match(/\bhref=["']([^"']+)["']/i)?.[1];
    if(!rel.split(/\s+/).includes('canonical')||!href)return false;
    try{
      const found=new URL(href.replaceAll('&amp;','&'),canonical);
      return found.origin===expected.origin&&found.pathname.replace(/\/+$/,'')===expected.pathname.replace(/\/+$/,'');
    }catch{return false;}
  });
}
const home=await get('/');
if(!hasCanonical(home,canonical+'/')) console.error('Canonical diagnostic: ',home.match(/<link[^>]+>/g)?.filter(x=>/canonical|href=/i.test(x)).slice(0,20));
assert(hasCanonical(home,canonical+'/'),'Homepage canonical missing');
assert(data(home).some(x=>(x['@type']==='WebSite' && x.name==='Anshdeep Singh') || x['@graph']?.some(y=>y['@type']==='WebSite' && y.name==='Anshdeep Singh')),'Homepage WebSite identity missing');
const about=await get('/about');
const profile=data(about).find(x=>x['@type']==='ProfilePage');
assert.equal(profile?.mainEntity?.name,'Anshdeep Singh');
assert.equal(profile.mainEntity.alternateName,'anshdeepofficial1');
assert.equal(profile.mainEntity['@id'],canonical+'/about#person');
assert(profile.mainEntity.sameAs.includes('https://github.com/anshdeepofficial1'));
assert(about.includes('Chandigarh University'));
assert(!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(about));
const work=await get('/work');
for(const url of projects){
  const path=new URL(url).pathname;
  assert(work.includes('href="'+path+'"'),path+' is not linked from work');
  const html=await get(path);
  assert(html.includes('Anshdeep Singh'),path+' missing author');
  assert(html.includes(canonical+'/about#person'),path+' missing identity reference');
  assert(hasCanonical(html,url),path+' missing canonical URL');
  assert(data(html).some(x=>x['@id']===url+'#project'),path+' missing structured project data');
}
console.log('Search discoverability verified: '+projects.length+' curated product pages with short URLs, schema, canonical links, sitemap and bot access at '+base);
