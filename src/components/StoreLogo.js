'use client';
import {useEffect,useState} from 'react';
export default function StoreLogo({className='',width=145,height=76}){const[logo,setLogo]=useState('/alifruits-logo.svg');useEffect(()=>{let alive=true;fetch('/api/storefront',{cache:'no-store'}).then(r=>r.json()).then(d=>{if(alive&&d.settings?.logoUrl)setLogo(d.settings.logoUrl)}).catch(()=>{});return()=>{alive=false}},[]);return <img src={logo} alt="AliFruits" width={width} height={height} className={className} loading="lazy"/>;}
