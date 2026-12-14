'use client';
import {useEffect,useState} from 'react';
import ReviewForm from './ReviewForm';
export default function ProductReviews({productId,productName,initialReviews=[]}){
 const [reviews,setReviews]=useState(initialReviews);
 async function refresh(){try{const r=await fetch(`/api/reviews?productId=${encodeURIComponent(productId)}`,{cache:'no-store'});if(r.ok){const d=await r.json();setReviews(d.items||[]);}}catch{}}
 useEffect(()=>{const t=setInterval(refresh,15000);return()=>clearInterval(t)},[productId]);
 const avg=reviews.length?reviews.reduce((s,r)=>s+Number(r.rating||0),0)/reviews.length:0;
 return <section className="product-reviews" id="reviews"><span className="eyebrow">CUSTOMER FEEDBACK</span><h2>Reviews for {productName}</h2><div className="review-summary"><strong>{reviews.length?avg.toFixed(1):'—'} ★</strong><span>{reviews.length} verified customer review{reviews.length===1?'':'s'}</span></div>{reviews.length?<div className="review-grid">{reviews.map(r=><article className="review-card" key={r._id}><div className="review-stars">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div><b>{r.title||'Verified customer review'}</b><p>{r.comment}</p>{r.image&&<img className="review-customer-image" src={r.image} alt={`Photo shared by ${r.customerName}`} loading="lazy"/>}<small>{r.customerName} · Verified purchase</small></article>)}</div>:<p>No approved reviews yet. After your order is delivered, you can share your experience.</p>}<ReviewForm product={{productId}} onSubmitted={refresh}/><p className="review-policy">Only customers with a delivered purchase can submit a review. Verified reviews appear here automatically after submission; the store can hide inappropriate content.</p></section>
}
