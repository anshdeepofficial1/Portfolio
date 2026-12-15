import type { Metadata } from 'next';
import Link from 'next/link';
import { ALL_WORK, CLIENT, FILTERS, MORE, countFor } from '@/lib/work';
import { productPath } from '@/lib/productPaths';
import { PageHead, SecHead } from '@/components/PageParts';
import { Chips, FilterScope, Filtered } from '@/components/pages/Filter';
import { ContactFooter } from '@/components/ContactFooter';
import { BrowserShot } from '@/components/BrowserShot';
import { ProductVisual } from '@/components/ProductVisual';
import { MockDrive } from '@/components/MockDrive';
import { Arrow } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Software Projects and Applications',
  description: 'Explore software projects by Anshdeep Singh, including AniDash Go, AniDash Android, ZYLO Website, ZYLO Android, VYBE, CopyCloud, SocialBoost and other published products.',
  alternates: { canonical: '/work' },
};

// the address bar shows a real domain only where one is known; otherwise just the product's name
const urlFor = (w: { ext: boolean; go: string; name: string; k: string }) => (w.ext ? w.go : w.name);

export default function WorkPage() {
  const total = String(ALL_WORK.length).padStart(2, '0');
  return (
    <FilterScope>
      <main>
        <PageHead
          title="Work"
          sup={total}
          lead={`Explore all ${ALL_WORK.length} of my selected published products, from Android apps and web experiences to developer tools and creative work.`}
          right={<Chips label="Filter work" items={FILTERS.map((f) => ({ key: f.key, label: f.label, count: countFor(f.key) }))} />}
        />
        <section className="wk on-bone" aria-labelledby="wk-h">
          <div className="wrap">
            <SecHead n="01" label="Selected" id="wk-h" right="Products and live experiences" />
            {/* case 00 is the site itself; it sits above the filters because it is every category at once */}
            <Filtered k="web"><article className="wkf grid">
              <Link className="wkf-s" href="/work/portfolio" data-cursor="view" aria-label="This site">
                <BrowserShot img="/img/actual/portfolio.jpg" url="anshdeepofficial1.tech" alt="The home page of this site" sizes="(max-width: 900px) 100vw, 66vw" drive="rise" />
              </Link>
              <div className="wkf-t">
                <p className="wkf-n mono"><span>Portfolio</span><span>Case study · included in total</span></p>
                <h2 className="wkf-h">This site</h2>
                <p className="lead">My personal Coding and Editing portfolio, with a shared AS identity and interactive motion.</p>
                <div className="tags">{['Identity', 'WebGL2', 'Next.js', 'GSAP'].map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                <p><Link className="lnk mono" href="/work/portfolio" data-cursor="link">Explore portfolio<Arrow /></Link> <a className="lnk mono" href="https://github.com/anshdeepofficial1/Portfolio" target="_blank" rel="noopener">GitHub<Arrow/></a></p>
              </div>
            </article></Filtered>
            {CLIENT.map((w, i) => {
              const ext = w.ext ? { target: '_blank', rel: 'noopener' } : {};
              const productUrl = productPath(w.k);
              const live = w.k==='anidash-go'||w.k==='zylo-web' ? w.href : undefined;
              return (
                <Filtered k={w.fil} key={w.k}>
                  <article className="wkf grid">
                    <Link className="wkf-s" href={productUrl} data-cursor="view" aria-label={`Explore ${w.name} product details`}>
                      <BrowserShot img={w.img} url={urlFor(w)} liveUrl={live} video={w.video} alt={`${w.name} ${w.previewLabel}`} sizes="(max-width: 900px) 100vw, 66vw" drive="rise" />
                    </Link>
                    <div className="wkf-t">
                      <p className="wkf-n mono"><span>{String(i + 1).padStart(2,"0")} / {total}</span><span>{w.cat} · {w.previewLabel}</span></p>
                      <h2 className="wkf-h"><Link href={productPath(w.k)}>{w.name}</Link></h2>
                      <p className="lead">{w.desc}</p>
                      {w.features&&<ul className="project-features">{w.features.map(feature=><li key={feature}>{feature}</li>)}</ul>}<div className="tags">{w.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                      <p><Link className="lnk mono" href={productUrl} data-cursor="link">View product<Arrow /></Link> <a className="lnk mono" href={w.href} target="_blank" rel="noopener noreferrer" data-cursor="link">{w.href.includes("github.com") ? "Repository" : "Visit website"}<Arrow /></a>{w.github && w.github!==w.href && <a className="lnk mono" style={{marginLeft:20}} href={w.github} target="_blank" rel="noopener">GitHub<Arrow/></a>}</p>
                    </div>
                  </article>
                </Filtered>
              );
            })}
          </div>
        </section>
        <section className="wkm" aria-labelledby="wkm-h">
          <div className="wrap">
            <SecHead n="03" label="More projects" id="wkm-h" />
            <div className="sec-top grid">
              <h2 className="t-d2 gc-1-8">More products, thoughtfully presented.</h2>
              <p className="lead mute gc-9-12">Selected independent tools and creative experiments.</p>
            </div>
            <div className="wkm-g">
              {MORE.filter(w=>w.k!=='portfolio').map((w, i) => (
                <Filtered k={w.fil} key={w.k}>
                  <article className="wkm-c">
                    <Link href={productPath(w.k)} aria-label={`Explore ${w.name} product details`} className="product-card-preview">{['zmb','snapstream','fueltracker','deepfake'].includes(w.k) ? <ProductVisual type={w.k} name={w.name}/> : w.previewUnavailable ? <div className="product-missing"><p>Public project preview not available</p></div> : <BrowserShot img={w.img} url={urlFor(w)} alt={`${w.name} ${w.previewLabel}`} sizes="(max-width: 900px) 100vw, 50vw" drive="rise" />}
                    </Link>
                    <div className="wkm-r"><h3><Link href={productPath(w.k)}>{w.name}</Link></h3><span className="mono mute">{String(i + CLIENT.length + 2).padStart(2,'0')} / {total}</span></div>
                    <p className="mono">{w.cat} · {w.previewLabel}</p>
                    <p>{w.desc}</p>{w.features&&<ul className="project-features">{w.features.map(feature=><li key={feature}>{feature}</li>)}</ul>}<div className="tags">{w.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div><div className="repo-actions"><Link className="lnk mono" href={productPath(w.k)}>View product<Arrow /></Link><a className="lnk mono" href={w.href} target={w.ext?"_blank":undefined} rel="noopener">{w.href.includes("github.com")?"Open repository":"Visit website"}<Arrow /></a>{w.github&&w.github!==w.href&&<a className="lnk mono" href={w.github} target="_blank" rel="noopener">GitHub<Arrow/></a>}</div>
                  </article>
                </Filtered>
              ))}
            </div>
          </div>
        </section>
      </main>
      <ContactFooter />
      <MockDrive />
    </FilterScope>
  );
}

