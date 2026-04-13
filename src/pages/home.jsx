import { Link } from 'react-router-dom'
import { useAuth } from '../auth-context'

export default function HomePage() {
  const { user, logout } = useAuth()

  return (
    <main className="page">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Home Feed</h2>
        <button onClick={logout}>Log out</button>
      </header>

      <p>Signed in as: {user?.email}</p>

      <nav style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <Link to="/daily-spark">Daily Spark</Link>
        <Link to="/mood-ring">Mood Ring</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/onboarding">Onboarding</Link>
      </nav>

      <section style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
        <h3>Close Friends Feed</h3>
        <p>No posts yet. Next step: connect Firestore queries.</p>
      </section>
    </main>
  )
}