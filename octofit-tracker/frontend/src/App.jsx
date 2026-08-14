import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import logo from './assets/octofitapp-small.png'
import Activities from './components/Activities.jsx'
import Leaderboard from './components/Leaderboard.jsx'
import Teams from './components/Teams.jsx'
import Users from './components/Users.jsx'
import Workouts from './components/Workouts.jsx'
import './App.css'

function resolveApiBaseUrl() {
  const configuredCodespace = import.meta.env.VITE_CODESPACE_NAME?.trim()

  if (configuredCodespace) {
    return `https://${configuredCodespace}-8000.app.github.dev/api`
  }

  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:8000/api'
  }

  const codespaceMatch = window.location.hostname.match(/^(.*)-5173\.app\.github\.dev$/)
  if (codespaceMatch?.[1]) {
    return `https://${codespaceMatch[1]}-8000.app.github.dev/api`
  }

  return 'http://localhost:8000/api'
}

function App() {
  const apiBaseUrl = resolveApiBaseUrl()
  const isCodespaceConfigured = Boolean(import.meta.env.VITE_CODESPACE_NAME?.trim())

  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="brand-wrap">
          <img className="brand-logo" src={logo} alt="OctoFit logo" />
          <div>
            <p className="eyebrow">OctoFit Tracker</p>
            <h1>React 19 Presentation Tier</h1>
          </div>
        </div>
        <p className="api-base">API Base: {apiBaseUrl}</p>
      </header>

      {!isCodespaceConfigured && (
        <section className="container pb-2">
          <div className="alert alert-warning mb-0" role="alert">
            VITE_CODESPACE_NAME is not set. Using a safe fallback API URL so requests do not use
            undefined hostnames.
          </div>
        </section>
      )}

      <nav className="container py-3">
        <ul className="nav nav-pills app-nav">
          <li className="nav-item">
            <NavLink className="nav-link" to="/users">
              Users
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/teams">
              Teams
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/activities">
              Activities
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/workouts">
              Workouts
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/leaderboard">
              Leaderboard
            </NavLink>
          </li>
        </ul>
      </nav>

      <section className="container pb-4">
        <Routes>
          <Route path="/" element={<Navigate to="/users" replace />} />
          <Route path="/users" element={<Users apiBaseUrl={apiBaseUrl} />} />
          <Route path="/teams" element={<Teams apiBaseUrl={apiBaseUrl} />} />
          <Route path="/activities" element={<Activities apiBaseUrl={apiBaseUrl} />} />
          <Route path="/workouts" element={<Workouts apiBaseUrl={apiBaseUrl} />} />
          <Route path="/leaderboard" element={<Leaderboard apiBaseUrl={apiBaseUrl} />} />
        </Routes>
      </section>
    </main>
  )
}

export default App
