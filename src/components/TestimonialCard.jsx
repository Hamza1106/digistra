import { useRef } from 'react'

export default function TestimonialCard({ item, index, onPlay, featured = false }) {
  const videoRef = useRef(null)

  // Muted preview on hover (only if a video exists)
  const startPreview = () => {
    const v = videoRef.current
    if (v) {
      v.currentTime = 0
      v.play().catch(() => {})
    }
  }
  const stopPreview = () => videoRef.current?.pause()

  const num = String(index + 1).padStart(2, '0')

  return (
    <article
      className={`card reveal ${featured ? 'card-featured' : ''}`}
      style={{ '--d': `${index * 80}ms` }}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
    >
      <button className="card-media" onClick={() => onPlay(item)} aria-label={`Play ${item.name}'s story`}>
        {item.video ? (
          <video ref={videoRef} src={item.video} poster={item.poster || undefined} muted loop playsInline preload="metadata" />
        ) : (
          <div className="card-placeholder">
            <span className="big-num">{num}</span>
          </div>
        )}
        <span className="play">
          <svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
        </span>
        <span className="media-tag">{item.video ? 'Watch story' : 'Video coming soon'}</span>
      </button>

      <div className="card-body">
        <div className="card-top">
          <span className="card-num">{num}</span>
          <span className="result">{item.result}</span>
        </div>
        <p className="quote">“{item.quote}”</p>
        <div className="card-foot">
          <h4>{item.name}</h4>
          <span>{item.role}, {item.business}</span>
          <span className="service">{item.service}</span>
        </div>
      </div>
    </article>
  )
}
