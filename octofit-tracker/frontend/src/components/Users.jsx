import { useEffect, useState } from 'react'

function resolveUsersEndpoint(apiBaseUrl) {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim()

  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev/api/users/`
  }

  if (apiBaseUrl) {
    return `${apiBaseUrl}/users/`
  }

  return 'http://localhost:8000/api/users/'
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

function Users({ apiBaseUrl }) {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadUsers() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(resolveUsersEndpoint(apiBaseUrl), {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`Users request failed with status ${response.status}`)
        }

        const payload = await response.json()
        setUsers(normalizeCollection(payload))
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message)
        }
      } finally {
        setLoading(false)
      }
    }

    loadUsers()

    return () => controller.abort()
  }, [apiBaseUrl])

  if (loading) {
    return <div className="alert alert-info">Loading users...</div>
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>
  }

  return (
    <article className="panel">
      <h2 className="panel-title">Users ({users.length})</h2>
      <div className="table-responsive">
        <table className="table table-striped table-sm mb-0">
          <thead>
            <tr>
              <th>Username</th>
              <th>Name</th>
              <th>Email</th>
              <th>Team</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id || user.id || user.username}>
                <td>{user.username ?? '-'}</td>
                <td>{`${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() || '-'}</td>
                <td>{user.email ?? '-'}</td>
                <td>{user.teamId?.name ?? user.teamId ?? '-'}</td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan="4">No users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </article>
  )
}

export default Users
