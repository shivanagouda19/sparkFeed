import { useState } from 'react'

export default function OnboardingPage() {
  const [name, setName] = useState('')

  return (
    <main className="page">
      <h2>Welcome</h2>
      <p>Set up your profile and add close friends later.</p>
      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        <input
          placeholder="Display name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button>Save</button>
      </div>
    </main>
  )
}