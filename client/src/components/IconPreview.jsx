// --------------- ICON PREVIEW -------------->
// is supposed to show the icons in the svg file. double check what was causing it to crash
import { useEffect, useState } from 'react'

export default function IconPreview() {
  const [ids, setIds] = useState([])

  useEffect(() => {
    fetch('/icons.svg')
      .then((res) => res.text())
      .then((text) => {
        const doc = new DOMParser().parseFromString(text, 'image/svg+xml')
        setIds([...doc.querySelectorAll('symbol')].map((s) => s.id))
      })
  }, [])

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, padding: 24, background: 'white', color: 'black' }}>
      {ids.map((id) => (
        <figure key={id}>
          <svg width="48" height="48" aria-hidden="true">
            <use href={`/icons.svg#${id}`} />
          </svg>
          <figcaption>{id}</figcaption>
        </figure>
      ))}
    </div>
  )
}