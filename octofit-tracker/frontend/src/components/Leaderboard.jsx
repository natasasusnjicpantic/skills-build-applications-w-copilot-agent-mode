import { useEffect, useState } from 'react'

function resolveLeaderboardEndpoint(apiBaseUrl) {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim()

  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev/api/leaderboard/`
  }

  if (apiBaseUrl) {
    return `${apiBaseUrl}/leaderboard/`
  }

  return 'http://localhost:8000/api/leaderboard/'
}

function normalizeCollection(payload) {
  if (Array.isArray(payload)) {
    return payload
  }

  if (payload && typeof payload === 'object') {
    if (Array.isArray(payload.results)) {
      return payload.results
    }
    if (Array.isArray(payload.items)) {
      return payload.items
    }
    if (Array.isArray(payload.data)) {
      return payload.data
    }
  }

  return []
}

function Leaderboard({ apiBaseUrl }) {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadLeaderboard() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(resolveLeaderboardEndpoint(apiBaseUrl), {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`Leaderboard request failed with status ${response.status}`)
        }

        const payload = await response.json()
        setEntries(normalizeCollection(payload))
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message)
        }
      } finally {
        setLoading(false)
      }
    }

    loadLeaderboard()

    return () => controller.abort()
  }, [apiBaseUrl])

  if (loading) {
    return <div className="alert alert-info">Loading leaderboard...</div>
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>
  }

  return (
    <article className="panel">
      <h2 className="panel-title">Leaderboard ({entries.length})</h2>
      <div className="table-responsive">
        <table className="table table-striped table-sm mb-0">
          <thead>
            <tr>
              <th>Rank</th>
              <th>User</th>
              <th>Activities</th>
              <th>Distance</th>
              <th>Calories</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry._id || entry.id || `${entry.userId}-${entry.rank}`}>
                <td>{entry.rank ?? '-'}</td>
                <td>{entry.userId?.username ?? entry.userId ?? '-'}</td>
                <td>{entry.totalActivities ?? '-'}</td>
                <td>{entry.totalDistance ?? '-'}</td>
                <td>{entry.totalCalories ?? '-'}</td>
              </tr>
            ))}
            {entries.length === 0 && (
              <tr>
                <td colSpan="5">No leaderboard entries found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </article>
  )
}

export default Leaderboard
