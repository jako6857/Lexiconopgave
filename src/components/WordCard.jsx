import { useMemo, useState } from 'react'

function WordCard({ entry, onPlayAudio, onRelatedWordClick }) {
  const phoneticLabel = entry.phonetic || entry.phonetics?.find((item) => item.text)?.text
  const audioSource = entry.phonetics?.find((item) => item.audio)?.audio
  const meanings = entry.meanings || []
  const [activeMeaningIndex, setActiveMeaningIndex] = useState(0)

  const activeMeaning = meanings[activeMeaningIndex] || meanings[0]

  const { uniqueSynonyms, uniqueAntonyms } = useMemo(() => {
    if (!activeMeaning) {
      return { uniqueSynonyms: [], uniqueAntonyms: [] }
    }

    const synonyms = [
      ...(activeMeaning.synonyms || []),
      ...activeMeaning.definitions.flatMap((definition) => definition.synonyms || []),
    ]
    const antonyms = [
      ...(activeMeaning.antonyms || []),
      ...activeMeaning.definitions.flatMap((definition) => definition.antonyms || []),
    ]

    return {
      uniqueSynonyms: [...new Set(synonyms)].slice(0, 10),
      uniqueAntonyms: [...new Set(antonyms)].slice(0, 10),
    }
  }, [activeMeaning])

  return (
    <article className="word-card" aria-live="polite">
      <header className="word-card-header">
        <div>
          <h2>{entry.word}</h2>
          {phoneticLabel && <p className="phonetic">{phoneticLabel}</p>}
        </div>
        <button
          type="button"
          className="audio-button"
          onClick={() => onPlayAudio(audioSource)}
          disabled={!audioSource}
          title={audioSource ? 'Play pronunciation' : 'No pronunciation available'}
          aria-label="Play pronunciation"
        >
          🔊
        </button>
      </header>

      {meanings.length > 0 && (
        <div className="meaning-tabs" role="tablist" aria-label="Part of speech">
          {meanings.map((meaning, index) => (
            <button
              key={`${entry.word}-${meaning.partOfSpeech}-${index}`}
              type="button"
              className={`meaning-tab ${activeMeaningIndex === index ? 'meaning-tab-active' : ''}`}
              onClick={() => setActiveMeaningIndex(index)}
              role="tab"
              aria-selected={activeMeaningIndex === index}
            >
              {meaning.partOfSpeech}
            </button>
          ))}
        </div>
      )}

      {activeMeaning && (
        <section className="meaning-item">
          <h3>{activeMeaning.partOfSpeech} :</h3>
          <ul>
            {activeMeaning.definitions?.slice(0, 4).map((definition, index) => (
              <li key={`${activeMeaning.partOfSpeech}-${index}`}>
                <p>{definition.definition}</p>
                {definition.example && <p className="example">"{definition.example}"</p>}
              </li>
            ))}
          </ul>

          {uniqueSynonyms.length > 0 && (
            <div className="word-links-group">
              <p>Synonyms:</p>
              <div className="word-link-row">
                {uniqueSynonyms.map((word) => (
                  <button
                    key={`syn-${word}`}
                    type="button"
                    className="word-pill"
                    onClick={() => onRelatedWordClick(word)}
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          )}

          {uniqueAntonyms.length > 0 && (
            <div className="word-links-group">
              <p>Antonyms:</p>
              <div className="word-link-row">
                {uniqueAntonyms.map((word) => (
                  <button
                    key={`ant-${word}`}
                    type="button"
                    className="word-pill alt"
                    onClick={() => onRelatedWordClick(word)}
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {entry.sourceUrls?.[0] && (
        <p className="source-link">
          Source:{' '}
          <a href={entry.sourceUrls[0]} target="_blank" rel="noreferrer">
            {entry.sourceUrls[0]}
          </a>
        </p>
      )}
    </article>
  )
}

export default WordCard
