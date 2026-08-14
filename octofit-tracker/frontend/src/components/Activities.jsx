import { useEffect, useState } from 'react'

function resolveActivitiesEndpoint(apiBaseUrl) {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim()

  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev/api/activities/`
  }

  if (apiBaseUrl) {
    return `${apiBaseUrl}/activities/`
  }

  return 'http://localhost:8000/api/activities/'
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

function Activities({ apiBaseUrl }) {
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadActivities() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(resolveActivitiesEndpoint(apiBaseUrl), {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`Activities request failed with status ${response.status}`)
        }

        const payload = await response.json()
        setActivities(normalizeCollection(payload))
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message)
        }
      } finally {
        setLoading(false)
      }
    }

    loadActivities()

    return () => controller.abort()
  }, [apiBaseUrl])

  if (loading) {
    return <div className="alert alert-info">Loading activities...</div>
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>
  }

  return (
    <article className="panel">
      <h2 className="panel-title">Activities ({activities.length})</h2>
      <div className="table-responsive">
        <table className="table table-striped table-sm mb-0">
          <thead>
            <tr>
              <th>User</th>
              <th>Type</th>
              <th>Duration</th>
              <th>Calories</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((activity) => (
              <tr key={activity._id || activity.id}>
                <td>{activity.userId?.username ?? activity.userId ?? '-'}</td>
                <td>{activity.type ?? '-'}</td>
                <td>{activity.duration ?? '-'} min</td>
                <td>{activity.caloriesBurned ?? '-'}</td>
                <td>{activity.date ? new Date(activity.date).toLocaleDateString() : '-'}</td>
              </tr>
            ))}
            {activities.length === 0 && (
              <tr>
                <td colSpan="5">No activities found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </article>
  )
}

export default Activities
