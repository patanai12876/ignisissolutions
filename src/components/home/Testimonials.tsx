'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

const reviews = [
  { quote: "They did an amazing job with my brand's branding and marketing. After running paid ads my brand started getting much more attention and visibility.", name: 'Muhammad Ali', avatar: '/reviews/ali.png' },
  { quote: "Great experience with Ignisis Solutions! They did an excellent job with our website. Their marketing services were great. Highly professional, creative, and recommended for quality services.", name: 'TTT Global Services', avatar: '/reviews/TTT.jpg' },
  { quote: "We've been working with Ignisis Solutions for almost a year for our marketing and lead generation, and the experience has been really good so far. The team understands our requirements, communicates well, and we've seen a noticeable ...", name: 'Muhammad Irfan', avatar: '/clients/muhammad-irfan-review.png' },
  { quote: "We've been working with Ignisis Solutions for over 5 years, and the experience has been excellent. Their team is professional, reliable, and always delivers high-quality work on time. From website development to digital marketing, they ...", name: 'SECO', avatar: '/reviews/sco.png' },
  { quote: 'Working with them was a great experience. They really understood our goals and delivered excellent website results. Professional, responsive, and easy to work with. Highly recommended.', name: 'S.Z Tensile', avatar: '/reviews/SZ.png' },
]

function GoogleMark() {
  return <svg className="google-mark" viewBox="0 0 48 48" role="img" aria-label="Google"><path fill="#4285F4" d="M43.6 20.1H42V20H24v8h11.3A12 12 0 0 1 24 36a12 12 0 1 1 8-20.9l5.7-5.7A20 20 0 1 0 44 24c0-1.3-.1-2.6-.4-3.9Z"/><path fill="#34A853" d="M6.3 14.7 12.9 19A12 12 0 0 1 24 12c3.1 0 5.8 1.2 8 3.1l5.7-5.7A20 20 0 0 0 6.3 14.7Z"/><path fill="#FBBC05" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A12 12 0 0 1 12.7 28l-6.5 5A20 20 0 0 0 24 44Z"/><path fill="#EA4335" d="M43.6 20.1H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C41 35.4 44 30 44 24c0-1.3-.1-2.6-.4-3.9Z"/></svg>
}

export default function Testimonials({ className = '' }: { className?: string }) {
 const [index, setIndex] = useState(0)
 const [paused, setPaused] = useState(false)
 useEffect(() => {
   if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
   const timer = window.setInterval(() => setIndex((current) => (current + 1) % reviews.length), 3500)
   return () => window.clearInterval(timer)
 }, [paused])
 const select = (next: number) => setIndex((next + reviews.length) % reviews.length)

 return <section className={`section reviews ${className}`.trim()} id="reviews"><div className="section-inner">
   <div className="review-top"><div className="section-heading"><span className="eyebrow">Kind words, real partnerships</span><h2>What our clients say.</h2></div><a className="rating" href="https://maps.app.goo.gl/FqqMdUWNSQitXJNKA" target="_blank" rel="noopener noreferrer" aria-label="Visit Ignisis Solutions Google profile"><GoogleMark /><span className="rating-label">Find us on Google</span><b aria-hidden="true">↗</b></a></div>
     <div className="review-carousel" aria-label="Client review carousel">
     <div className="review-stage" aria-live="off">{reviews.map((review, i) => {
       const offset = (i - index + reviews.length) % reviews.length
       const position = offset === 0 ? 'is-active' : offset === 1 ? 'is-next' : offset === reviews.length - 1 ? 'is-previous' : 'is-hidden'
       return <article className={`review-card ${position}`} aria-hidden={position === 'is-hidden'} key={review.name}><div className="review-card-source"><GoogleMark /><span>Google review excerpt</span><span className="stars" aria-label="5 out of 5 stars">★★★★★</span></div><blockquote>“{review.quote}”</blockquote><div className="review-person"><Image className="review-avatar" src={review.avatar} alt="" width={42} height={42} /><span><strong>{review.name}</strong></span></div></article>
     })}</div>
     <div className="review-controls" aria-label="Review controls"><button className="review-control" type="button" aria-label="Previous review" onClick={() => select(index - 1)}>←</button><div className="review-dots" aria-label="Choose a review">{reviews.map((review, i) => <button className="review-dot" type="button" key={review.name} aria-label={`Show review ${i + 1}`} aria-current={i === index} onClick={() => select(i)} />)}</div><button className="review-control" type="button" aria-label="Next review" onClick={() => select(index + 1)}>→</button><button className="review-control review-pause" type="button" aria-pressed={paused} onClick={() => setPaused((current) => !current)}>{paused ? 'Play' : 'Pause'}</button></div>
   </div>
 </div></section>
}
