import CharacterCard from '../CharacterCard/CharacterCard'
import './CharacterGrid.css'

function CharacterGrid({ characters }) {
  return (
    <section className="character-grid">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </section>
  )
}

export default CharacterGrid