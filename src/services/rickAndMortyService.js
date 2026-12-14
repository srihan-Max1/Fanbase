
const API_URL = 'https://rickandmortyapi.com/api/character'

export async function getCharacters(page = 1, name = '', status = '') {
  const params = new URLSearchParams()

  params.append('page', page)

  if (name) params.append('name', name)
  if (status) params.append('status', status)

  const response = await fetch(`${API_URL}?${params}`)

  if (response.status === 404) {
    return { results: [], info: null }
  }

  if (!response.ok) {
    throw new Error('Failed to fetch characters')
  }

  return response.json()
}

export async function getCharacterById(id) {
  const response = await fetch(`${API_URL}/${id}`)

  if (!response.ok) {
    throw new Error('Character not found')
  }

  return response.json()
}
