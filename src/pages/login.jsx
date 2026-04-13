import { useState } from 'react'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import { auth, firebaseConfigError } from '../firebase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignup, setIsSignup] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!auth) {
      setError(firebaseConfigError)
      return
    }

    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password)
      } else {
        await signInWithEmailAndPassword(auth, email, password)
      }
      navigate('/')
    } catch (err) {
      setError(err.message || 'Authentication failed')
    }
  }

  return (
    <main className="page" style={{ maxWidth: 420 }}>
      <h1>SparkFeed</h1>
      <p>Daily Spark + Mood Ring for close friends.</p>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12, marginTop: 16 }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">{isSignup ? 'Create account' : 'Log in'}</button>
      </form>
      {firebaseConfigError ? (
        <p style={{ color: '#8a2a2a', marginTop: 10 }}>{firebaseConfigError}</p>
      ) : null}
      {error ? <p style={{ color: 'crimson' }}>{error}</p> : null}
      <button onClick={() => setIsSignup((v) => !v)} style={{ marginTop: 12 }}>
        {isSignup ? 'Have an account? Log in' : 'New here? Create account'}
      </button>
    </main>
  )
}