import { useEffect, useState } from 'react'

function resolveWorkoutsEndpoint(apiBaseUrl) {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim()

  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev/api/workouts/`
  }

  if (apiBaseUrl) {
    return `${apiBaseUrl}/workouts/`
  }

  return 'http://localhost:8000/api/workouts/'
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

function Workouts({ apiBaseUrl }) {
  const [workouts, setWorkouts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadWorkouts() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(resolveWorkoutsEndpoint(apiBaseUrl), {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`Workouts request failed with status ${response.status}`)
        }

        const payload = await response.json()
        setWorkouts(normalizeCollection(payload))
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message)
        }
      } finally {
        setLoading(false)
      }
    }

    loadWorkouts()

    return () => controller.abort()
  }, [apiBaseUrl])

  if (loading) {
    return <div className="alert alert-info">Loading workouts...</div>
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>
  }

  return (
    <article className="panel">
      <h2 className="panel-title">Workouts ({workouts.length})</h2>
      <div className="table-responsive">
        <table className="table table-striped table-sm mb-0">
          <thead>
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Difficulty</th>
              <th>Duration</th>
              <th>Exercises</th>
            </tr>
          </thead>
          <tbody>
            {workouts.map((workout) => (
              <tr key={workout._id || workout.id || workout.title}>
                <td>{workout.title ?? '-'}</td>
                <td>{workout.type ?? '-'}</td>
                <td>{workout.difficulty ?? '-'}</td>
                <td>{workout.duration ?? '-'} min</td>
                <td>{workout.exercises?.length ?? 0}</td>
              </tr>
            ))}
            {workouts.length === 0 && (
              <tr>
                <td colSpan="5">No workouts found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </article>
  )
}

export default Workouts
