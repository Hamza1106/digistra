import { useEffect, useRef } from 'react'

export default function VideoModal({ item, onClose }) {
  const closeButton = useRef(null)

  useEffect(() => {
    if (!item) return
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus({ preventScroll: true })
    }
  }, [item, onClose])

  if (!item) return null
  const attribution = [item.role, item.business].filter(Boolean).join(', ')

  return (
    <div className="modal" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="video-title">
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button ref={closeButton} type="button" className="modal-close" onClick={onClose} aria-label="Close video">Close ✕</button>
        <div className="modal-video">
          {item.video ? (
            <video src={item.video} poster={item.poster || undefined} controls autoPlay playsInline preload="metadata">
              {item.captions?.map(({ src, lang, label }) => (
                <track key={lang} kind="captions" src={src} srcLang={lang} label={label} />
              ))}
            </video>
          ) : (
            <div className="modal-empty">
              <p>This story is being filmed.</p>
              <span>Check back soon.</span>
            </div>
          )}
        </div>
        <div className="modal-info">
          <div>
            <h3 id="video-title">{item.name}</h3>
            {attribution && <p>{attribution}</p>}
          </div>
          {item.service && <span className="service">{item.service}</span>}
        </div>
      </div>
    </div>
  )
}
