import Image from 'next/image';
type Props={type:string;name:string};
const details:Record<string,{eyebrow:string;headline:string;caption:string;accent:string;symbol:string}> = {
 zmb:{eyebrow:'PROCEDURAL ANIMATION',headline:'Every choice changes the story.',caption:'Branching story · narration · motion',accent:'#be4f69',symbol:'◈'},
 snapstream:{eyebrow:'BROWSER EXTENSION',headline:'Find the images you need.',caption:'Discover · filter · export',accent:'#409dff',symbol:'▧'},
 fueltracker:{eyebrow:'TRIP COST INTELLIGENCE',headline:'Plan the journey. Know the cost.',caption:'Distance · fuel · toll estimates',accent:'#5bcf9b',symbol:'↗'},
 deepfake:{eyebrow:'MEDIA FORENSICS',headline:'Examine before you trust.',caption:'Inspect signals · research context',accent:'#b59cff',symbol:'◎'}
};
/** Editorial concept tiles intentionally NOT represented as application screenshots. */
export function ProductVisual({type,name}:Props){
 const v=details[type]??{eyebrow:'INDEPENDENT PRODUCT',headline:name,caption:'Explore project details',accent:'#6f9fff',symbol:'◇'};
 return <div className="pv" style={{'--pv-accent':v.accent} as React.CSSProperties} role="img" aria-label={name+' project concept illustration'}>
   <span className="pv-grain" aria-hidden="true"/>
   <span className="pv-top"><span className="pv-brand">{v.symbol}</span><span>{v.eyebrow}</span></span>
   <span className="pv-burst" aria-hidden="true">{v.symbol}</span>
   {type==='snapstream'&&<span className="pv-logo"><Image src="/img/actual/snapstream-extension.png" alt="SnapStream official icon" width={380} height={210} sizes="(max-width:700px) 35vw, 190px"/></span>}
   <span className="pv-copy"><strong>{name}</strong><b>{v.headline}</b><small>{v.caption}</small></span>
   <span className="pv-end" aria-hidden="true">PROJECT / 2026 <span>↗</span></span>
 </div>;
}
