
import { useState, useEffect } from 'react'
import { getCharacters } from '../services/rickAndMortyService'
import CharacterGrid from '../components/CharacterGrid/CharacterGrid'

function Home() {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [page, setPage] = useState(1)
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')
  const [info, setInfo] = useState(null)

  useEffect(() => {
    async function fetchCharacters() {
      setLoading(true)
      setError(null)

      try {
        const data = await getCharacters(page, name, status)

        setCharacters(data.results)
        setInfo(data.info)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCharacters()
  }, [page, name, status])

  return (
    <main className="home">
      <h1>Rick and Morty FanBase</h1>
      <p className="subtitle">Explore the characters of the multiverse.</p>

      <div className="filters">
        <input
          type="text"
          placeholder="Search characters..."
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            setPage(1)
          }}
        />

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value)
            setPage(1)
          }}
        >
          <option value="">All statuses</option>
          <option value="alive">Alive</option>
          <option value="dead">Dead</option>
          <option value="unknown">Unknown</option>
        </select>
      </div>

      {loading && <p className="message">Loading characters...</p>}

      {error && <p className="message error">{error}</p>}

      {!loading && !error && (
        <>
          {characters.length > 0 ? (
            <CharacterGrid characters={characters} />
          ) : (
            <p className="message">No characters found.</p>
          )}

          {info && (
            <div className="pagination">
              <button
                disabled={!info.prev}
                onClick={() => setPage(page - 1)}
              >
                Previous
              </button>

              <span>Page {page} of {info.pages}</span>

              <button
                disabled={!info.next}
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </main>
  )
}

export default Home
