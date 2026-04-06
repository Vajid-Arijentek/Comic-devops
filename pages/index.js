import Link from 'next/link'
import { stories } from '../data/stories'

export default function Home() {
  return (
    <div className="page-root">
      <div className="card">
        <div className="hero-section">
          <div className="hero-text">
            <h1 className="title">Comic Storybook!</h1>
            <p className="subtitle">Pick an adventure, hero!</p>
          </div>
          <div className="hero-image">
             <img src="/hero_mascot.png" alt="Hero Mascot" />
          </div>
        </div>

        <div className="stories-grid">
          {stories.map((s) => (
            <Link key={s.id} href={`/stories/${s.id}`} className="story-card">
              <div className="cover">
                {s.cover ? (
                  <img src={s.cover} alt={s.title} />
                ) : (
                  <div className="cover-title">{s.title}</div>
                )}
              </div>
              <div className="meta">
                <strong>{s.title}</strong>
                <span className="author">{s.author}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
