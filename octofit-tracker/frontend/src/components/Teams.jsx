import { useEffect, useState } from 'react'

function resolveTeamsEndpoint(apiBaseUrl) {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim()

  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev/api/teams/`
  }

  if (apiBaseUrl) {
    return `${apiBaseUrl}/teams/`
  }

  return 'http://localhost:8000/api/teams/'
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

function Teams({ apiBaseUrl }) {
  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadTeams() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(resolveTeamsEndpoint(apiBaseUrl), {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`Teams request failed with status ${response.status}`)
        }

        const payload = await response.json()
        setTeams(normalizeCollection(payload))
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message)
        }
      } finally {
        setLoading(false)
      }
    }

    loadTeams()

    return () => controller.abort()
  }, [apiBaseUrl])

  if (loading) {
    return <div className="alert alert-info">Loading teams...</div>
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>
  }

  return (
    <article className="panel">
      <h2 className="panel-title">Teams ({teams.length})</h2>
      <div className="table-responsive">
        <table className="table table-striped table-sm mb-0">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Leader</th>
              <th>Members</th>
            </tr>
          </thead>
          <tbody>
            {teams.map((team) => (
              <tr key={team._id || team.id || team.name}>
                <td>{team.name ?? '-'}</td>
                <td>{team.description ?? '-'}</td>
                <td>{team.leaderId?.username ?? team.leaderId ?? '-'}</td>
                <td>{team.memberIds?.length ?? 0}</td>
              </tr>
            ))}
            {teams.length === 0 && (
              <tr>
                <td colSpan="4">No teams found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </article>
  )
}

export default Teams
