import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ALL_WORK } from '@/lib/work';
import { SITE_URL } from '@/lib/site';
import { PERSON_ID, PERSON_NAME, safeJsonLd } from '@/lib/structuredData';
import { PageHead, SecHead } from '@/components/PageParts';
import { ContactFooter } from '@/components/ContactFooter';
import { Arrow } from '@/components/Icons';

const projects = ALL_WORK.filter(w => w.k !== 'portfolio');
const galleries: Record<string,{src:string;label:string}[]> = {
  zylo: [{src:'/img/actual/zylo-home.jpg',label:'Home'},{src:'/img/actual/zylo-discover.jpg',label:'Discover'},{src:'/img/actual/zylo-library.jpg',label:'Library'},{src:'/img/actual/zylo-settings.jpg',label:'Settings'}],
  vybe: [{src:'/img/actual/vybe-app-home.png',label:'Home'},{src:'/img/actual/vybe-app-player.png',label:'Now Playing'},{src:'/img/actual/vybe-app-library.png',label:'Library'},{src:'/img/actual/vybe-app-search.png',label:'Search'}],
  anidash: [{src:'/img/actual/anidash-app-home.jpg',label:'Home'},{src:'/img/actual/anidash-app-details.jpg',label:'Anime Details'},{src:'/img/actual/anidash-mobile-discover.jpg',label:'Discover'},{src:'/img/actual/anidash-mobile-library.jpg',label:'Library'}],
  copycloud: [{src:'/img/actual/copycloud-send.png',label:'Send'},{src:'/img/actual/copycloud-retrieve.png',label:'Retrieve'},{src:'/img/actual/copycloud-about.png',label:'About'}]
};
type Props = {params: Promise<{slug: string}>};
const getProject = (slug: string) => projects.find(w=>w.k===slug);
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(w=>({slug:w.k})); }

type Shot = {src:string;label:string};
const screenshots:Record<string,Shot[]> = {
  zylo: [
    {src:'/img/actual/zylo-home.jpg',label:'Home · movie and TV discovery'},
    {src:'/img/actual/zylo-discover.jpg',label:'Discover · browse the catalog'},
    {src:'/img/actual/zylo-library.jpg',label:'Library · saved entertainment'},
    {src:'/img/actual/zylo-settings.jpg',label:'Settings · personalization'}
  ],
  anidash: [
    {src:'/img/actual/anidash-app-home.jpg',label:'AniDash desktop home'},
    {src:'/img/actual/anidash-app-details.jpg',label:'Anime detail screen'},
    {src:'/img/actual/anidash-mobile-discover.jpg',label:'Mobile discovery'},
    {src:'/img/actual/anidash-mobile-library.jpg',label:'Mobile library'}
  ],
  'anidash-web':[
    {src:'/img/actual/anidash.jpg',label:'AniDash website'}
  ],
  vybe:[
    {src:'/img/actual/vybe-app-home.png',label:'Music discovery'},
    {src:'/img/actual/vybe-app-player.png',label:'Now playing'},
    {src:'/img/actual/vybe-app-library.png',label:'Your library'},
    {src:'/img/actual/vybe-app-search.png',label:'Music search'}
  ],
  copycloud:[
    {src:'/img/actual/copycloud-send.png',label:'Send content'},
    {src:'/img/actual/copycloud-retrieve.png',label:'Retrieve shared content'},
    {src:'/img/actual/copycloud-about.png',label:'About CopyCloud'}
  ],
  snapstream:[{src:'/img/actual/snapstream-extension.png',label:'Browser extension interface'}]
};

export async function generateMetadata({params}:Props):Promise<Metadata> {
  const w=getProject((await params).slug);
  if(!w) return {};
  const path='/projects/'+w.k;
  const title=w.name+' — Project by '+PERSON_NAME;
  const description = w.desc.length <= 155 ? w.desc : w.short.length <= 155 ? w.short : w.desc.slice(0,155).replace(/\s+\S*$/, '') + '…';
  return { title:{absolute:title},description,alternates:{canonical:path},
    openGraph:{type:'website',title,description,url:path,images:w.img?[{url:w.img,alt:w.name+' screenshot'}]:[]},
    twitter:{card:'summary_large_image',title,description,images:w.img?[w.img]:[]}
  };
}
export default async function ProjectPage({params}:Props) {
  const w=getProject((await params).slug);
  if(!w) notFound();
  const url=SITE_URL+'/projects/'+w.k;
  const shots=screenshots[w.k] ?? (w.img&&!w.previewUnavailable?[{src:w.img,label:w.name+' project screenshot'}]:[]);
  const schema={'@context':'https://schema.org','@type':w.fil==='creative'?'CreativeWork':'SoftwareApplication',
    '@id':url+'#product',name:w.name,url,description:w.desc,author:{'@id':PERSON_ID},
    ...(w.github?{codeRepository:w.github}:{}),...(shots.length?{image:shots.map(s=>SITE_URL+s.src)}:{}),
    ...(w.fil==='app'?{applicationCategory:'MultimediaApplication'}:{})};
  const related=projects.filter(p=>p.k!==w.k&&p.fil===w.fil).slice(0,3);
  return <><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJsonLd(JSON.stringify(schema))}}/>
    <PageHead title={w.name} lead={w.short} right={<Link href="/work" className="lnk mono">All products<Arrow/></Link>}/>
    <section className="wk on-bone"><div className="wrap">
      <SecHead n="01" label={w.cat}/>
      <div className="product-intro">
        <div>
          <p className="mono product-eyebrow">PROJECT SHOWCASE · {w.fil.toUpperCase()}</p>
          <h2 className="t-d2">Built to solve a real problem.</h2>
          <p className="lead">{w.desc}</p>
          <div className="tags">{w.tags.map(tag=><span className="tag" key={tag}>{tag}</span>)}</div>
          <div className="product-links">
            <a href={w.href} className="btn btn-line" target="_blank" rel="noopener noreferrer">{w.href.includes('github.com')?'Explore repository':'Open product'}<Arrow/></a>
            {w.github&&w.github!==w.href&&<a href={w.github} className="lnk mono" target="_blank" rel="noopener noreferrer">Source code<Arrow/></a>}
          </div>
        </div>
        {shots.length>0?<a className="product-hero" href={shots[0].src} target="_blank" rel="noopener noreferrer" aria-label={'Open '+w.name+' screenshot'}>
          <Image src={shots[0].src} alt={shots[0].label} fill sizes="(max-width:900px) 100vw, 58vw" priority className="product-shot-image"/>
          <span className="product-photo-caption">{shots[0].label} · View full image</span>
        </a>:<div className="product-no-shot">Screenshots not publicly available for this project. See the repository for its development progress.</div>}
      </div>
    </div></section>
    {shots.length>0&&<section className="wk product-gallery-section"><div className="wrap">
      <SecHead n="02" label="Inside the product" right={shots.length+' verified project image'+(shots.length===1?'':'s')}/>
      <div className="product-gallery">{shots.map((shot,i)=><a href={shot.src} key={shot.src} target="_blank" rel="noopener noreferrer" className="product-gallery-card" aria-label={'Open full screenshot: '+shot.label}>
        <div className="product-gallery-image"><Image src={shot.src} alt={shot.label} fill sizes="(max-width:700px) 92vw, (max-width:1100px) 46vw, 31vw" /></div>
        <span className="mono">{String(i+1).padStart(2,'0')} / {String(shots.length).padStart(2,'0')} · {shot.label}</span>
      </a>)}</div>
    </div></section>}
    <section className="wk on-bone"><div className="wrap">
      <SecHead n="03" label="What it does"/>
      <div className="product-intro product-features-area">
        <h2 className="t-d2">Features & technology.</h2>
        <div>
          {w.features?.length?<ul className="product-feature-grid">{w.features.map(f=><li key={f}>{f}</li>)}</ul>:<p>{w.desc}</p>}
          <p className="mono product-source-note">Discover the product through its real screenshots and public source. Features reflect the current published project description.</p>
        </div>
      </div>
    </div></section>
    {related.length>0&&<section className="wk"><div className="wrap">
      <SecHead n="04" label="Explore more"/>
      <div className="product-related">{related.map(p=><Link key={p.k} href={'/projects/'+p.k} className="product-related-item">
        <span>{p.name}</span><span className="mono">{p.cat} ↗</span>
      </Link>)}</div>
    </div></section>}
  </main><ContactFooter/></>;
}
