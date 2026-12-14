import { Link } from 'react-router-dom'
import './CharacterCard.css'

function CharacterCard({ character }) {
  return (
    <article className="character-card">
      <Link to={`/character/${character.id}`}>
        <img src={character.image} alt={character.name} />

        <div className="character-info">
          <h2>{character.name}</h2>
          <p>{character.status} - {character.species}</p>
        </div>
      </Link>
    </article>
  )
}

export default CharacterCard
