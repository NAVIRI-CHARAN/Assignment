import { useState, useRef, useEffect } from 'react'
import WidgetShell from './WidgetShell'

const STORAGE_KEY = 'assignment-gallery-images'

function uid() {
  return 'id-' + Math.random().toString(36).slice(2,9)
}

export default function GalleryWidget() {
  const [images, setImages] = useState([])
  const fileRef = useRef(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setImages(JSON.parse(raw))
    } catch(e){}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(images))
    } catch(e){}
  }, [images])

  const onFiles = (e) => {
    const files = Array.from(e.target.files || [])
    const newImgs = files.map(f => ({ id: uid(), name: f.name, url: URL.createObjectURL(f) }))
    setImages(prev => [...newImgs, ...prev])
    e.target.value = ''
  }

  const onRemove = (id) => setImages(prev => prev.filter(x => x.id !== id))

  return (
    <WidgetShell>
      <div className="w-full">
        <div className="flex justify-between items-center">
          <div className="bg-[#1b1e22] rounded-full px-3 py-1 text-sm text-[var(--muted-text)]">Gallery</div>
          <div className="flex items-center gap-3">
            <button onClick={() => fileRef.current.click()} aria-label="Add images" className="px-3 py-1 rounded-full bg-black text-white text-sm btn-focus">+ ADD IMAGE</button>
            <button className="w-9 h-9 rounded-full bg-[#06b6d4] flex items-center justify-center" aria-label="previous">◀</button>
            <button className="w-9 h-9 rounded-full bg-[#06b6d4] flex items-center justify-center" aria-label="next">▶</button>
          </div>
          <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={onFiles} />
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {images.length === 0 && <div className="col-span-3 text-[var(--muted-text)]">No images yet. Click Add Image to add photos.</div>}
          {images.map(img => (
            <div key={img.id} className="relative rounded-lg overflow-hidden h-28 bg-[#0e0f11] flex items-center justify-center">
              <img src={img.url} alt={img.name} className="object-cover w-full h-full" />
              <button onClick={() => onRemove(img.id)} aria-label={`Remove ${img.name}`} className="absolute top-2 right-2 bg-white/90 px-2 py-0.5 rounded text-sm">✕</button>
            </div>
          ))}
        </div>
      </div>
    </WidgetShell>
  )
}
