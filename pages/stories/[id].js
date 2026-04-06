import { useRouter } from 'next/router'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { stories } from '../../data/stories'

export default function Reader() {
  const router = useRouter()
  const { id } = router.query
  const story = stories.find((s) => s.id === id)
  const [pageIndex, setPageIndex] = useState(0)

  useEffect(() => {
    setPageIndex(0)
  }, [id])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'ArrowRight') setPageIndex((p) => Math.min(p + 1, (story?.pages?.length || 1) - 1))
      if (e.key === 'ArrowLeft') setPageIndex((p) => Math.max(p - 1, 0))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [story])

  if (!story) {
    return (
      <div className="page-root">
        <div className="card">
          <div className="card-inner">
            <p>Story not found.</p>
            <Link href="/">Back to stories</Link>
          </div>
        </div>
      </div>
    )
  }

  const page = story.pages[pageIndex]

  return (
    <div className="page-root">
      <div className="card reader">
        <div className="reader-header">
          <div className="left">
            <Link href="/">← Back</Link>
          </div>
          <div className="center">
            <div className="story-title">{story.title}</div>
            <div className="story-author">{story.author}</div>
          </div>
          <div className="right">
            <button onClick={() => setPageIndex((p) => Math.max(0, p - 1))} disabled={pageIndex === 0}>
              Prev
            </button>
            <span className="page-count">{pageIndex + 1}/{story.pages.length}</span>
            <button onClick={() => setPageIndex((p) => Math.min(p + 1, story.pages.length - 1))} disabled={pageIndex === story.pages.length - 1}>
              Next
            </button>
          </div>
        </div>

        <div className="comic-page">
          <div className="panel">
            <h3 className="panel-title">{page.title}</h3>
            <p className="panel-text">{page.text}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
