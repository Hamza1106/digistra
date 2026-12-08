export default function TestimonialCard({ item, index, onPlay, featured = false }) {
  const num = String(index + 1).padStart(2, '0')
  const attribution = [item.role, item.business].filter(Boolean).join(', ')

  return (
    <article
      className={`card reveal ${featured ? 'card-featured' : ''}`}
      style={{ '--d': `${index * 80}ms` }}
    >
      <button type="button" className="card-media" onClick={() => onPlay(item)} aria-label={`Watch ${item.name}`}>
        {item.poster ? (
          <img src={item.poster} alt="" loading={featured ? 'eager' : 'lazy'} />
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
          {item.result && <span className="result">{item.result}</span>}
        </div>
        <p className="quote">{item.summary}</p>
        <div className="card-foot">
          <h4>{item.name}</h4>
          {attribution && <span>{attribution}</span>}
          {item.service && <span className="service">{item.service}</span>}
        </div>
      </div>
    </article>
  )
}
