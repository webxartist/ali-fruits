'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {ChevronLeft,ChevronRight,Pause,Play} from 'lucide-react';

export default function HeroSlider({slides=[],fallback={}}){
 const active=(slides||[]).filter(s=>s&&s.active!==false&&s.media);
 const data=active.length?active:[{title:fallback.heroTitle||'Nature’s goodness, delivered fresh.',subtitle:fallback.heroText||'Handpicked fruits bursting with flavour and freshness.',media:fallback.heroVideo||fallback.heroImage,type:fallback.heroVideo?'video':'image',buttonText:'Shop fresh fruits',link:'/shop'}];
 const [index,setIndex]=useState(0); const [paused,setPaused]=useState(false);
 useEffect(()=>{if(paused||data.length<2)return;const t=setInterval(()=>setIndex(i=>(i+1)%data.length),6500);return()=>clearInterval(t)},[paused,data.length]);
 const s=data[index]||data[0];
 return <section className="hero hero-slider"><div className="hero-slide-media" key={`${index}-${s.media}`}>{s.type==='video'?<video key={s.media} className="hero-background-media" src={s.media} autoPlay muted loop playsInline poster={s.poster||undefined}/>:<img key={s.media} className="hero-background-media" src={s.media} alt={s.alt||s.title||'Fresh fruits from AliFruits'}/>}</div><div className="hero-overlay"/><div className="wrap hero-inner"><div className="hero-copy"><span className="eyebrow">{s.eyebrow||'FRESH • NATURAL • DELICIOUS'}</span><h1>{s.title||fallback.heroTitle||'Nature’s goodness, delivered fresh.'}</h1><p>{s.subtitle||fallback.heroText||'Handpicked fruits bursting with flavour and freshness.'}</p><div className="hero-buttons"><Link className="btn primary" href={s.link||'/shop'}>{s.buttonText||'Shop fresh fruits'} <span>→</span></Link><a className="text-link" href="#categories">Explore categories</a></div><div className="hero-proof"><span>✓ Carefully selected</span><span>✓ Freshness first</span><span>✓ Local delivery</span></div></div></div>{data.length>1&&<div className="hero-controls"><button aria-label="Previous slide" onClick={()=>setIndex(i=>(i-1+data.length)%data.length)}><ChevronLeft/></button><button aria-label={paused?'Play slider':'Pause slider'} onClick={()=>setPaused(p=>!p)}>{paused?<Play/>:<Pause/>}</button><button aria-label="Next slide" onClick={()=>setIndex(i=>(i+1)%data.length)}><ChevronRight/></button><div className="hero-dots">{data.map((x,i)=><button key={`${x.media}-${i}`} aria-label={`Go to slide ${i+1}`} className={i===index?'selected':''} onClick={()=>setIndex(i)}/>)}</div></div>}</section>
}
