// Rick and Morty API — https://rickandmortyapi.com/documentation
const CHARACTERS_URL = 'https://rickandmortyapi.com/api/character'

// Returns the first page of characters (up to 20).
export async function fetchCharacters({ signal } = {}) {
  const response = await fetch(CHARACTERS_URL, { signal })
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`.trim())
  }
  const data = await response.json()
  return data.results
}
