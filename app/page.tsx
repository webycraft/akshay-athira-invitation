'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { wedding } from './config'

function Ornament({ small = false }: { small?: boolean }) {
  return <div className={`ornament ${small ? 'ornament-small' : ''}`} aria-hidden="true"><span>✽</span><i /><span>❧</span><i /><span>✽</span></div>
}

type ImageAsset = { src: string; width: number; height: number; alt: string }

function CoverFloral() {
  return <svg className="cover-floral" viewBox="0 0 260 430" role="img" aria-label="Symmetrical lotus and jasmine ornament">
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M130 410 C112 354 145 318 130 270 C116 224 144 186 130 139 C117 97 132 57 130 20" />
      <path d="M129 337 C86 334 66 307 53 277 C82 275 109 289 130 314 M131 337 C174 334 194 307 207 277 C178 275 151 289 130 314" />
      <path d="M129 259 C89 252 69 231 53 207 C81 199 107 214 130 239 M131 259 C171 252 191 231 207 207 C179 199 153 214 130 239" />
      <path d="M129 176 C96 168 80 147 68 125 C94 119 115 134 130 157 M131 176 C164 168 180 147 192 125 C166 119 145 134 130 157" />
      <path d="M130 103 C102 97 88 80 81 62 C104 60 119 71 130 86 M130 103 C158 97 172 80 179 62 C156 60 141 71 130 86" />
      <path d="M92 399 Q130 375 168 399 M101 411 Q130 394 159 411" />
      <path d="M46 298 C27 285 20 264 24 243 C45 252 57 268 58 287 M214 298 C233 285 240 264 236 243 C215 252 203 268 202 287" />
      <path d="M49 216 C27 205 17 185 20 164 C43 172 56 189 59 207 M211 216 C233 205 243 185 240 164 C217 172 204 189 201 207" />
    </g>
    <g fill="currentColor" stroke="currentColor" strokeWidth="1.2">
      <g transform="translate(130 44)"><path d="M0 21 C-20 8 -18 -9 0 -18 C18 -9 20 8 0 21Z"/><path d="M-2 20 C-27 18 -34 4 -27 -8 C-12 -7 -5 6 -2 20Z"/><path d="M2 20 C27 18 34 4 27 -8 C12 -7 5 6 2 20Z"/><circle cy="14" r="3" fill="#ead9ad"/></g>
      <g transform="translate(130 148)"><path d="M0 24 C-22 8 -20 -9 0 -20 C20 -9 22 8 0 24Z"/><path d="M-3 23 C-29 20 -37 4 -28 -9 C-13 -8 -5 6 -3 23Z"/><path d="M3 23 C29 20 37 4 28 -9 C13 -8 5 6 3 23Z"/><circle cy="16" r="3" fill="#ead9ad"/></g>
      <g transform="translate(130 232)"><path d="M0 23 C-23 10 -22 -8 0 -18 C22 -8 23 10 0 23Z"/><path d="M-4 21 C-31 21 -38 5 -29 -8 C-14 -7 -6 5 -4 21Z"/><path d="M4 21 C31 21 38 5 29 -8 C14 -7 6 5 4 21Z"/><circle cy="15" r="3" fill="#ead9ad"/></g>
      <g transform="translate(130 327)"><path d="M0 24 C-20 5 -15 -13 0 -20 C15 -13 20 5 0 24Z"/><path d="M-2 23 C-31 20 -40 5 -31 -10 C-15 -8 -5 5 -2 23Z"/><path d="M2 23 C31 20 40 5 31 -10 C15 -8 5 5 2 23Z"/><path d="M-42 24 Q-22 6 0 22 Q22 6 42 24" fill="none" stroke="#896331"/><circle cy="15" r="3" fill="#ead9ad"/></g>
      <g fill="#ead9ad" stroke="#8a6535"><circle cx="48" cy="123" r="4"/><circle cx="212" cy="123" r="4"/><circle cx="35" cy="203" r="4"/><circle cx="225" cy="203" r="4"/><circle cx="40" cy="278" r="4"/><circle cx="220" cy="278" r="4"/></g>
    </g>
  </svg>
}

function GoldParticles() {
  return <div className="gold-particles" aria-hidden="true">{Array.from({length:18},(_,i)=><i key={i} style={{'--x':`${(i*37+9)%100}%`,'--y':`${(i*53+13)%100}%`,'--delay':`${(i%7)*-.48}s`} as CSSProperties} />)}</div>
}

function Lightbox({ images, start, close }: { images: ImageAsset[]; start: number; close: () => void }) {
  const [index, setIndex] = useState(start)
  const touchX = useRef<number | null>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') setIndex(i => (i + 1) % images.length); if (e.key === 'ArrowLeft') setIndex(i => (i - 1 + images.length) % images.length) }
    window.addEventListener('keydown', onKey); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [images.length, close])
  const previous = () => setIndex(i => (i - 1 + images.length) % images.length)
  const next = () => setIndex(i => (i + 1) % images.length)
  return <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} onTouchStart={e => { touchX.current = e.touches[0].clientX }} onTouchEnd={e => { if (touchX.current === null) return; const delta = touchX.current - e.changedTouches[0].clientX; touchX.current = null; if (Math.abs(delta) > 45) delta > 0 ? next() : previous() }} role="dialog" aria-modal="true" aria-label="Photograph viewer">
    <button className="lightbox-close" onClick={close} aria-label="Close photo">×</button>
    <button className="lightbox-arrow left" aria-label="Previous photo" onClick={e => { e.stopPropagation(); previous() }}>‹</button>
    <motion.div className="lightbox-media" key={index} initial={{ opacity: .45, x: 14 }} animate={{ opacity: 1, x: 0 }} onClick={e => e.stopPropagation()}><Image src={images[index].src} alt={images[index].alt} width={images[index].width} height={images[index].height} sizes="95vw" priority /></motion.div>
    <button className="lightbox-arrow right" aria-label="Next photo" onClick={e => { e.stopPropagation(); next() }}>›</button>
    <span className="lightbox-count">{index + 1} / {images.length}</span>
  </motion.div>
}

function Countdown() {
  const target = new Date(wedding.ceremony.countdownAt).getTime()
  const [left, setLeft] = useState(0)
  useEffect(() => { const tick = () => setLeft(Math.max(0, target - Date.now())); tick(); const id = setInterval(tick, 1000); return () => clearInterval(id) }, [target])
  const seconds = Math.floor(left / 1000)
  const parts = [['Days', Math.floor(seconds / 86400)], ['Hours', Math.floor(seconds / 3600) % 24], ['Minutes', Math.floor(seconds / 60) % 60], ['Seconds', seconds % 60]] as const
  return <div className="countdown" aria-label="Countdown to wedding">{parts.map(([label, value]) => <div className="count-cell" key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>)}</div>
}

export default function Home() {
  const [opened, setOpened] = useState(false)
  const [revealing, setRevealing] = useState(false)
  const [lightbox, setLightbox] = useState<{ images: ImageAsset[]; start: number } | null>(null)
  const [playing, setPlaying] = useState(false)
  const [slide, setSlide] = useState(0)
  const [invitationSlide, setInvitationSlide] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)
  const allCouple = wedding.images.couple
  const openInvitation = async () => { setRevealing(true); window.setTimeout(() => setOpened(true), 1050); const audio = audioRef.current; if (audio) { try { await audio.play(); setPlaying(true) } catch { setPlaying(false) } } }
  const toggleMusic = async () => { const audio = audioRef.current; if (!audio) return; if (playing) { audio.pause(); setPlaying(false) } else { try { await audio.play(); setPlaying(true) } catch { setPlaying(false) } } }
  const share = () => { const text = `Akshay & Athira — Sunday, 24 January 2027. Join us: ${wedding.website}`; window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer') }

  return <main>
    <audio ref={audioRef} src={wedding.music} loop preload="none" />
    <AnimatePresence>{!opened && <motion.section className={`opening ${revealing ? 'opening-revealing' : ''}`} initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: .8 }} aria-label="Wedding invitation envelope">
      <motion.div className="envelope-wrap" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .8 }}>
        <div className="envelope-glow" />
        <div className="envelope"><div className="envelope-paper cover-card"><div className="cover-border"><p className="cover-kicker">THE WEDDING CELEBRATION OF</p><div className="cover-hanging" aria-hidden="true"><i/><i/><i/></div><div className="cover-copy"><h1>AKSHAY <span>&amp;</span> ATHIRA</h1><p className="cover-date">24 JANUARY 2027</p><p className="cover-main">Together with their families</p></div><CoverFloral /><div className="cover-footer-ornament" aria-hidden="true"><i/><span>✽</span><i/></div></div></div><div className="envelope-flap" /><div className="envelope-front"><span className="seal">❧</span></div></div>
        <GoldParticles />
        {revealing && <div className="petal-field" aria-hidden="true">{Array.from({length:16},(_,i)=><i key={i} style={{'--i':i} as CSSProperties}>✿</i>)}</div>}
        <motion.button className="open-button" onClick={openInvitation} disabled={revealing} whileTap={{ scale: .96 }}>Tap to Open Invitation <span>↗</span></motion.button>
      </motion.div>
      <span className="opening-foot">A day of love, blessings &amp; new beginnings</span>
    </motion.section>}</AnimatePresence>

    {opened && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8 }}>
      <header className="site-nav"><a href="#top" className="brand">A <span>&amp;</span> A</a><nav><a href="#invitation">Invitation</a><a href="#celebration">Celebration</a><a href="#memories">Memories</a></nav><button className="music-button" onClick={toggleMusic} aria-label={playing ? 'Pause music' : 'Play music'}><span className={playing ? 'sound-bars on' : 'sound-bars'}><i/><i/><i/></span>{playing ? 'Pause music' : 'Play music'}</button></header>
      <section className="hero" id="top">
        <div className="hero-kicker">WITH THE BLESSINGS OF OUR FAMILIES</div>
        <motion.div className="hero-frame" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}><Image src={wedding.images.hero.src} alt={wedding.images.hero.alt} width={wedding.images.hero.width} height={wedding.images.hero.height} sizes="(max-width: 700px) 92vw, 72vw" priority fetchPriority="high" /><div className="frame-corner tl"/><div className="frame-corner tr"/><div className="frame-corner bl"/><div className="frame-corner br"/></motion.div>
        <div className="hero-names"><Ornament small /><h1>{wedding.couple.displayGroom}<span>&amp;</span>{wedding.couple.displayBride}</h1><p>Two hearts · One beautiful beginning</p><div className="hero-date">{wedding.ceremony.dateCompact.split(' · ').map((part, i) => <span key={part}>{i > 0 && <b>·</b>}{part} </span>)}</div></div>
        <a className="scroll-note" href="#invitation">SCROLL TO EXPLORE <span>↓</span></a>
      </section>

      <section className="invitation section-pad" id="invitation"><div className="section-heading"><span className="eyebrow">A NOTE FROM OUR FAMILIES</span><h2>With love, we invite you</h2><Ornament /></div><p className="invitation-copy">{wedding.wording.invitation}</p>
        <div className="family-panels"><div><span className="eyebrow">THE GROOM</span><h3>{wedding.couple.groom}</h3>{wedding.parents.groom.map(p => <p key={p}>{p}</p>)}</div><span className="family-divider">✽</span><div><span className="eyebrow">THE BRIDE</span><h3>{wedding.couple.bride}</h3>{wedding.parents.bride.map(p => <p key={p}>{p}</p>)}</div></div>
        <div className="invitation-showcase" aria-label="Original invitation slideshow">
          <div className="invitation-slide-wrap" onTouchStart={e => (e.currentTarget.dataset.touch = String(e.touches[0].clientX))} onTouchEnd={e => { const start = Number(e.currentTarget.dataset.touch || 0); const delta = start - e.changedTouches[0].clientX; if (Math.abs(delta) > 45) setInvitationSlide(i => (i + (delta > 0 ? 1 : -1) + wedding.images.invitation.length) % wedding.images.invitation.length) }}>
            <AnimatePresence mode="wait"><motion.button key={invitationSlide} className="invitation-slide" initial={{opacity:0,x:18}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-18}} transition={{duration:.28}} onClick={() => setLightbox({ images: wedding.images.invitation, start: invitationSlide })} aria-label={`View original invitation page ${invitationSlide + 1} full screen`}><Image src={wedding.images.invitation[invitationSlide].src} alt={wedding.images.invitation[invitationSlide].alt} width={2480} height={768} sizes="(max-width: 900px) 92vw, 900px" loading="lazy" /></motion.button></AnimatePresence>
            <button className="invitation-nav prev" onClick={() => setInvitationSlide(i => (i - 1 + wedding.images.invitation.length) % wedding.images.invitation.length)} aria-label="Previous invitation page">‹</button><button className="invitation-nav next" onClick={() => setInvitationSlide(i => (i + 1) % wedding.images.invitation.length)} aria-label="Next invitation page">›</button>
          </div>
          <div className="invitation-pagination"><div className="invitation-dots">{wedding.images.invitation.map((_,i)=><button key={i} className={i===invitationSlide?'active':''} onClick={()=>setInvitationSlide(i)} aria-label={`Show invitation page ${i+1}`} />)}</div><span>{invitationSlide+1} / {wedding.images.invitation.length}</span><button className="text-link" onClick={() => setLightbox({ images: wedding.images.invitation, start: invitationSlide })}>View full screen ↗</button></div>
        </div>
      </section>

      <section className="events section-pad" id="celebration"><div className="section-heading"><span className="eyebrow">SAVE THE DATE</span><h2>Our celebration</h2><Ornament /></div><Countdown /><p className="count-caption">UNTIL WE SAY “I DO”</p>
        <div className="event-grid"><article className="event-card"><span className="event-index">01 · THE WEDDING</span><div className="event-flower">✽</div><h3>Wedding Ceremony</h3><p className="event-date">{wedding.ceremony.date}</p><p className="event-time">Muhurtham · {wedding.ceremony.time}</p><div className="event-rule"/><strong>{wedding.ceremony.venue}</strong><p className="event-address">{wedding.ceremony.address}</p><a className="map-link" href={wedding.ceremony.maps} target="_blank" rel="noreferrer">Open in Google Maps ↗</a></article>
          <article className="event-card"><span className="event-index">02 · THE RECEPTION</span><div className="event-flower">❧</div><h3>Wedding Reception</h3><p className="event-date">{wedding.reception.date}</p><p className="event-time">{wedding.reception.time}</p><div className="event-rule"/><strong>{wedding.reception.venue}</strong><p className="event-address">{wedding.reception.address}</p><a className="map-link" href={wedding.reception.maps} target="_blank" rel="noreferrer">Open in Google Maps ↗</a><p className="reception-note">{wedding.wording.reception}</p></article></div>
      </section>

      <section className="gallery section-pad" id="memories"><div className="section-heading"><span className="eyebrow">A FEW MOMENTS, FOREVER</span><h2>Our story in frames</h2><Ornament /></div><div className="photo-grid">{allCouple.map((photo, i) => <motion.button key={photo.src} className="photo-tile" onClick={() => setLightbox({ images: allCouple, start: i })} aria-label={`Open couple photograph ${i + 1}`} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.42,delay:i*.045}}><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 700px) 46vw, (max-width: 1100px) 30vw, 340px" loading="lazy"/><span>VIEW PHOTO ↗</span></motion.button>)}</div></section>

      <section className="engagement section-pad"><div className="section-heading"><span className="eyebrow">THE FIRST OF MANY</span><h2>OUR ENGAGEMENT</h2><Ornament /></div><div className="engagement-slider" onTouchStart={e => (e.currentTarget.dataset.touch = String(e.touches[0].clientX))} onTouchEnd={e => { const start = Number(e.currentTarget.dataset.touch || 0); const delta = start - e.changedTouches[0].clientX; if (Math.abs(delta) > 40) setSlide(s => Math.max(0, Math.min(wedding.images.engagement.length - 1, s + (delta > 0 ? 1 : -1)))) }}><motion.div className="engagement-track" animate={{ x: `-${slide * 100}%` }} transition={{ type: 'spring', stiffness: 140, damping: 24 }}>{wedding.images.engagement.map((photo, i) => <button className="engagement-card" key={photo.src} onClick={() => setLightbox({ images: wedding.images.engagement, start: i })} aria-label={`View engagement photograph ${i+1}`}><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 700px) 88vw, 800px" loading="lazy"/><span>ENGAGEMENT · {String(i + 1).padStart(2, '0')}</span></button>)}</motion.div><button className="engagement-nav prev" onClick={() => setSlide(s=>Math.max(0,s-1))} aria-label="Previous engagement photo">‹</button><button className="engagement-nav next" onClick={() => setSlide(s=>Math.min(wedding.images.engagement.length-1,s+1))} aria-label="Next engagement photo">›</button></div><div className="slider-dots">{wedding.images.engagement.map((_, i) => <button key={i} className={slide === i ? 'active' : ''} onClick={() => setSlide(i)} aria-label={`Show engagement photo ${i + 1}`} />)}</div></section>

      <footer className="closing"><Ornament /><p className="closing-quote">“{wedding.wording.closing}”</p><h2>We can’t wait to celebrate<br/>with you.</h2><div className="closing-names">AKSHAY <span>&amp;</span> ATHIRA</div><button className="share-button" onClick={share}><span>◉</span> Share this invitation</button><div className="footer-rule"/><a className="footer-brand" href={wedding.photographer.website} target="_blank" rel="noreferrer">{wedding.photographer.name}</a><a className="footer-phone" href={`tel:${wedding.photographer.tel}`}>{wedding.photographer.phone}</a><a className="footer-website" href={wedding.photographer.website} target="_blank" rel="noreferrer">frameadsphotography.com ↗</a><p className="credit">Made with love · FRAMEADS PHOTOGRAPHY</p></footer>
      <button className="floating-music" onClick={toggleMusic} aria-label={playing ? 'Pause music' : 'Play music'}>{playing ? 'Ⅱ' : '♫'}</button>
    </motion.div>}
    <AnimatePresence>{lightbox && <Lightbox images={lightbox.images} start={lightbox.start} close={() => setLightbox(null)} />}</AnimatePresence>
  </main>
}
