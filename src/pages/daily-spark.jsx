import { useState } from 'react'

export default function DailySparkPage() {
  const [text, setText] = useState('')

  return (
    <main className="page">
      <h2>Daily Spark</h2>
      <p>Prompt: What made you smile today?</p>
      <textarea
        rows={5}
        placeholder="Share your quick spark..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: '100%', marginTop: 16 }}
      />
      <button style={{ marginTop: 12 }}>Post Spark</button>
    </main>
  )
}