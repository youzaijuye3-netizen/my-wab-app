'use client'
import { useState } from 'react'

export default function Home() {
  const [text, setText] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const summarize = async () => {
    setLoading(true)
    const res = await fetch('/api/summarize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    })
    const data = await res.json()
    setResult(data.summary)
    setLoading(false)
  }

  return (
    <main style={{ maxWidth: '600px', margin: '60px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ marginBottom: '24px' }}>AI 要約ツール</h1>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="要約したい文章を貼り付けてください"
        style={{ width: '100%', height: '200px', padding: '12px', fontSize: '14px', borderRadius: '8px', border: '1px solid #ccc' }}
      />
      <button
        onClick={summarize}
        disabled={loading || !text}
        style={{ marginTop: '12px', padding: '10px 24px', background: '#000', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}
      >
        {loading ? '要約中...' : '要約する'}
      </button>
      {result && (
        <div style={{ marginTop: '24px', padding: '16px', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>要約結果</p>
          <p style={{ lineHeight: '1.7' }}>{result}</p>
        </div>
      )}
    </main>
  )
}
