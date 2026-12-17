// Rick and Morty API — https://rickandmortyapi.com/documentation
const CHARACTERS_URL = 'https://rickandmortyapi.com/api/character'

// The API limits requests per address. Over the limit it answers
// 429 Too Many Requests without CORS headers, so the browser only reports
// "Failed to fetch". Such failures are retried with a growing pause.
const MAX_RETRIES = 3
const RETRY_DELAY_MS = 1000
const BUSY_MESSAGE = 'The server is busy or unreachable. Please try again in a moment.'

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    const id = setTimeout(resolve, ms)
    signal?.addEventListener('abort', () => {
      clearTimeout(id)
      reject(signal.reason)
    }, { once: true })
  })
}

// fetch() that retries network failures and 429 responses.
async function fetchWithRetry(url, { signal } = {}) {
  for (let attempt = 0; ; attempt++) {
    let response
    try {
      response = await fetch(url, { signal })
    } catch (err) {
      if (signal?.aborted) throw err
      response = null // network failure, usually a 429 without CORS headers
    }
    if (response && response.status !== 429) return response
    if (attempt >= MAX_RETRIES) throw new Error(BUSY_MESSAGE)
    await wait(RETRY_DELAY_MS * 2 ** attempt, signal)
  }
}

// Returns the first page of characters (up to 20) and the total count.
// With `name`, uses the API's name filter; the API answers 404 when nothing
// matches, which is returned as an empty result rather than an error.
// `page` (from 1) picks a page of 20; `nextPage` is the next page number, or
// null on the last page.
export async function fetchCharacters({ name, page = 1, signal } = {}) {
  const url = new URL(CHARACTERS_URL)
  const params = new URLSearchParams()
  if (name) params.set('name', name)
  if (page > 1) params.set('page', String(page))
  url.search = params.toString()

  const response = await fetchWithRetry(url, { signal })
  if (name && response.status === 404) {
    return { results: [], count: 0, nextPage: null }
  }
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`.trim())
  }
  const data = await response.json()
  const next = data.info.next ? Number(new URL(data.info.next).searchParams.get('page')) : null
  return { results: data.results, count: data.info.count, nextPage: next || null }
}
