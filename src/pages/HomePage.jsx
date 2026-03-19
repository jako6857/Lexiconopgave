import { useEffect, useState } from 'react'
import SearchForm from '../components/SearchForm'
import WordCard from '../components/WordCard'

const heroImageUrl =
  'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1500&q=80'

function HomePage() {
  const [query, setQuery] = useState('farmer')
  const [entry, setEntry] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function fetchWord(word) {
    const cleanedWord = word.trim().toLowerCase()

    if (!cleanedWord) {
      setError('Please type a word before searching.')
      setEntry(null)
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const response = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleanedWord)}`,
      )
      const payload = await response.json()

      if (!response.ok || !Array.isArray(payload) || payload.length === 0) {
        throw new Error(payload?.message || 'Word not found.')
      }

      setEntry(payload[0])
      setQuery(cleanedWord)
    } catch (fetchError) {
      setEntry(null)
      setError(fetchError.message || 'Something went wrong while searching.')
    } finally {
      setIsLoading(false)
    }
  }

  function handlePlayAudio(audioUrl) {
    if (!audioUrl) {
      return
    }

    const playableUrl = audioUrl.startsWith('//') ? `https:${audioUrl}` : audioUrl
    const audio = new Audio(playableUrl)
    audio.play().catch(() => {
      setError('Could not play pronunciation audio for this word.')
    })
  }

  function handleRelatedWordClick(word) {
    setQuery(word)
    fetchWord(word)
  }

  useEffect(() => {
    fetchWord('farmer')
  }, [])

  return (
    <section className="home-page">
      <div className="hero-banner" role="img" aria-label="Books in a library">
        <img src={heroImageUrl} alt="Open books in a library" />
        <div className="hero-overlay" />
        <div className="hero-copy">
          <p>Lexiconline</p>
          <h2>Enter a word to search for</h2>
        </div>
      </div>

      <div className="home-layout">
        <div className="result-column">
          {error && <p className="status-message error">{error}</p>}

          {!error && !entry && !isLoading && (
            <p className="status-message">Press Search to load the word details.</p>
          )}

          {entry && (
            <WordCard
              entry={entry}
              onPlayAudio={handlePlayAudio}
              onRelatedWordClick={handleRelatedWordClick}
            />
          )}
        </div>

        <aside className="search-panel">
          <h3>Enter a word to search for</h3>
          <SearchForm
            query={query}
            setQuery={setQuery}
            onSearch={fetchWord}
            isLoading={isLoading}
          />
          <p className="helper-text">Tip: click a synonym or antonym to search instantly.</p>
        </aside>
      </div>
    </section>
  )
}

export default HomePage
