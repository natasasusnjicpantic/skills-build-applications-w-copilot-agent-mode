import { useEffect, useMemo, useState } from 'react'
import logo from './assets/octofitapp-small.png'
import './App.css'

function resolveApiBaseUrl() {
  const envBase = import.meta.env.VITE_API_BASE_URL
  if (envBase) {
    return envBase
  }

  const { hostname } = window.location

  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'http://localhost:8000'
  }

  const codespaceMatch = hostname.match(/^(.*)-5173\.app\.github\.dev$/)
  if (codespaceMatch?.[1]) {
    return `https://${codespaceMatch[1]}-8000.app.github.dev`
  }

  return 'http://localhost:8000'
}

function App() {
  const apiBaseUrl = useMemo(() => resolveApiBaseUrl(), [])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [health, setHealth] = useState(null)
  const [users, setUsers] = useState([])
  const [activities, setActivities] = useState([])
  const [teams, setTeams] = useState([])
  const [workouts, setWorkouts] = useState([])
  const [leaderboard, setLeaderboard] = useState([])

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true)
      setError('')

      try {
        const endpoints = [
          '/api/health',
          '/api/users',
          '/api/activities',
          '/api/teams',
          '/api/workouts',
          '/api/leaderboard',
        ]

        const responses = await Promise.all(
          endpoints.map((endpoint) => fetch(`${apiBaseUrl}${endpoint}`)),
        )

        const failed = responses.find((response) => !response.ok)
        if (failed) {
          throw new Error(`API request failed with status ${failed.status}`)
        }

        const [healthData, usersData, activitiesData, teamsData, workoutsData, leaderboardData] =
          await Promise.all(responses.map((response) => response.json()))

        setHealth(healthData)
        setUsers(usersData)
        setActivities(activitiesData)
        setTeams(teamsData)
        setWorkouts(workoutsData)
        setLeaderboard(leaderboardData)
      } catch (requestError) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Could not connect to backend API.',
        )
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [apiBaseUrl])

  const topAthletes = leaderboard.slice(0, 3)

  return (
    <main className="app-shell">
      <header className="hero-banner">
        <div className="hero-content">
          <img className="octofit-logo" src={logo} alt="OctoFit logo" />
          <p className="eyebrow">OctoFit Tracker</p>
          <h1>Performance Command Center</h1>
          <p className="hero-copy">
            Live fitness, team, and leaderboard data connected to your Node + Express API.
          </p>
        </div>
        <div className="api-status-panel">
          <p>
            <strong>API Base:</strong> {apiBaseUrl}
          </p>
          <p>
            <strong>Status:</strong> {health?.status ?? 'Checking...'}
          </p>
          <p>
            <strong>Message:</strong> {health?.message ?? 'Waiting for response...'}
          </p>
        </div>
      </header>

      <section className="container py-4">
        {loading && (
          <div className="alert alert-info" role="status">
            Loading OctoFit dashboard...
          </div>
        )}

        {error && (
          <div className="alert alert-danger" role="alert">
            Failed to load data: {error}
          </div>
        )}

        <div className="row g-3 mb-4">
          <div className="col-12 col-md-6 col-xl-3">
            <article className="metric-card">
              <h2>Users</h2>
              <p className="metric-value">{users.length}</p>
            </article>
          </div>
          <div className="col-12 col-md-6 col-xl-3">
            <article className="metric-card">
              <h2>Activities</h2>
              <p className="metric-value">{activities.length}</p>
            </article>
          </div>
          <div className="col-12 col-md-6 col-xl-3">
            <article className="metric-card">
              <h2>Teams</h2>
              <p className="metric-value">{teams.length}</p>
            </article>
          </div>
          <div className="col-12 col-md-6 col-xl-3">
            <article className="metric-card">
              <h2>Workouts</h2>
              <p className="metric-value">{workouts.length}</p>
            </article>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-12 col-lg-7">
            <section className="panel">
              <h2 className="panel-title">Top Leaderboard</h2>
              <div className="table-responsive">
                <table className="table table-sm align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Athlete</th>
                      <th>Activities</th>
                      <th>Calories</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topAthletes.map((entry) => (
                      <tr key={entry._id}>
                        <td>#{entry.rank}</td>
                        <td>{entry.userId?.username ?? 'Unknown'}</td>
                        <td>{entry.totalActivities}</td>
                        <td>{entry.totalCalories}</td>
                      </tr>
                    ))}
                    {topAthletes.length === 0 && (
                      <tr>
                        <td colSpan="4">No leaderboard entries found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <div className="col-12 col-lg-5">
            <section className="panel">
              <h2 className="panel-title">Recent Activities</h2>
              <ul className="list-group list-group-flush">
                {activities.slice(0, 5).map((activity) => (
                  <li className="list-group-item px-0" key={activity._id}>
                    <div className="d-flex justify-content-between gap-3">
                      <span>
                        {activity.userId?.username ?? 'Unknown'} - {activity.type}
                      </span>
                      <strong>{activity.duration} min</strong>
                    </div>
                  </li>
                ))}
                {activities.length === 0 && (
                  <li className="list-group-item px-0">No activity data found.</li>
                )}
              </ul>
            </section>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
