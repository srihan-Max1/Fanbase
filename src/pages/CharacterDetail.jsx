
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getCharacterById } from '../services/rickAndMortyService'

function CharacterDetail() {
  const { id } = useParams()

  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchCharacter() {
      try {
        const data = await getCharacterById(id)
        setCharacter(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCharacter()
  }, [id])

  if (loading) return <p className="message">Loading character...</p>
  if (error) return <p className="message error">{error}</p>

  return (
    <main className="detail-page">
      <Link to="/" className="back-link">← Back to characters</Link>

      <div className="detail-card">
        <img src={character.image} alt={character.name} />

        <div>
          <h1>{character.name}</h1>

          <p><strong>Status:</strong> {character.status}</p>
          <p><strong>Species:</strong> {character.species}</p>
          <p><strong>Gender:</strong> {character.gender}</p>
          <p><strong>Origin:</strong> {character.origin.name}</p>
          <p><strong>Location:</strong> {character.location.name}</p>
        </div>
      </div>
    </main>
  )
}

export default CharacterDetail
