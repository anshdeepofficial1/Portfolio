'use client';
import Image from 'next/image';
import {useEffect,useRef,useState} from 'react';

type Props = {
  img:string; sizes:string; className?:string; priority?:boolean;
  url:string; alt?:string; video?:string; drive?:'rise'; liveUrl?:string;
};
const panels:Record<string,string[]>={
 '/img/actual/zylo-home.jpg':[
  '/img/actual/zylo-home.jpg','/img/actual/zylo-discover.jpg',
  '/img/actual/zylo-library.jpg','/img/actual/zylo-settings.jpg'
 ],
 '/img/actual/vybe-app-home.png':[
  '/img/actual/vybe-app-home.png','/img/actual/vybe-app-player.png',
  '/img/actual/vybe-app-library.png','/img/actual/vybe-app-search.png'
 ]
};
/** Wide, real product image montage: not a distorted portrait-phone screenshot. */
export function BrowserShot({img,sizes,className,priority,url,alt,video,drive,liveUrl}:Props){
 const viewport=useRef<HTMLSpanElement>(null);
 const [mountLive,setMountLive]=useState(false);
 useEffect(()=>{
  if(!liveUrl || !viewport.current)return;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const save=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData;
  const highRes=window.innerWidth*window.innerHeight*(window.devicePixelRatio||1)**2>6500000;
  if(reduce || save || highRes)return;
  const observer=new IntersectionObserver(entries=>setMountLive(entries.some(e=>e.isIntersecting)),{rootMargin:'100px',threshold:0.1});
  observer.observe(viewport.current);
  return ()=>observer.disconnect();
 },[liveUrl]);
 const montage=panels[img];
 return <span ref={viewport} className={'bw'+(className?' '+className:'')+(montage?' bw-montage':'')+(liveUrl?' bw-live':'')} data-drive={drive} role={alt?'img':undefined} aria-label={alt}>
   <span className="bw-win">
     <span className="bw-bar"><i/><i/><i/><span className="bw-url">{url}</span></span>
     <span className="bw-view">
       {montage ? <span className="bw-montage-grid" aria-hidden="true">
         {montage.map((src,i)=><span className="bw-montage-cell" key={src}><Image src={src} alt="" fill sizes="(max-width:900px) 25vw, 15vw" priority={priority&&i===0}/></span>)}
       </span> : <Image src={img} alt="" fill sizes={sizes} priority={priority}/>}
       {video&&<video src={video} muted loop playsInline preload="none"/>}
       {mountLive&&liveUrl&&<iframe className="bw-live-frame" src={liveUrl} title={alt||'Live website preview'} tabIndex={-1} loading="lazy" sandbox="allow-scripts allow-same-origin" referrerPolicy="strict-origin-when-cross-origin" aria-hidden="true"/>}
     </span>
   </span>
 </span>;
}
