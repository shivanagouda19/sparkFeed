import { useState } from 'react'

const moods = ['Happy', 'Calm', 'Focused', 'Tired', 'Stressed', 'Excited']

export default function MoodRingPage() {
  const [selectedMood, setSelectedMood] = useState('')

  return (
    <main className="page">
      <h2>Mood Ring</h2>
      <p>One tap to post your mood.</p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
        {moods.map((mood) => (
          <button key={mood} onClick={() => setSelectedMood(mood)}>
            {mood}
          </button>
        ))}
      </div>
      <p style={{ marginTop: 12 }}>Selected: {selectedMood || 'None'}</p>
      <button disabled={!selectedMood}>Post Mood</button>
    </main>
  )
}