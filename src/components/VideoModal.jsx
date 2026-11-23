import { useEffect } from 'react'

export default function VideoModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div className="modal" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">Close ✕</button>
        <div className="modal-video">
          {item.video ? (
            <video src={item.video} poster={item.poster || undefined} controls autoPlay playsInline />
          ) : (
            <div className="modal-empty">
              <p>This story is being filmed.</p>
              <span>Check back soon.</span>
            </div>
          )}
        </div>
        <div className="modal-info">
          <div>
            <h3>{item.name}</h3>
            <p>{item.role}, {item.business}</p>
          </div>
          <span className="service">{item.service}</span>
        </div>
      </div>
    </div>
  )
}
