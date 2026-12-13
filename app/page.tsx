'use client'
import { useState, useEffect } from 'react'

type HistoryItem = {
  id: string
  prompt: string
  bpm: number
  key: string
  genre: string
  createdAt: string
}

export default function Home() {
  const [prompt, setPrompt] = useState('')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [showHistory, setShowHistory] = useState(false)

  const fetchHistory = async () => {
    const res = await fetch('/api/generate')
    const data = await res.json()
    if (data.success) setHistory(data.data)
  }

  useEffect(() => {
    fetchHistory()
  }, [])

  const generate = async () => {
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch('/api/generate', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }) 
      })
      const data = await res.json()
      setResult(data)
      if (data.success) fetchHistory()
    } catch (e) {
      setResult({ success: false, error: 'Network error' })
    }
    setLoading(false)
  }

  const downloadMidi = () => {
    if (!result?.midiBase64) return
    const link = document.createElement('a')
    link.href = `data:audio/midi;base64,${result.midiBase64}`
    link.download = 'grahms-n-melody.mid'
    link.click()
  }

  return (
    <main className="min-h-screen bg-white text-black p-4 md:p-8 max-w-4xl mx-auto">
      <header className="mb-8 md:mb-12">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">Grahm's 'n' Melody</h1>
            <p className="text-base md:text-lg text-neutral-600">AI-Powered MIDI Generation Engine</p>
          </div>
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className="text-sm bg-neutral-100 hover:bg-neutral-200 px-4 py-2 rounded-lg"
          >
            {showHistory ? 'Hide' : 'History'}
          </button>
        </div>
      </header>
      
      {showHistory && (
        <div className="mb-8 border border-neutral-200 rounded-lg p-4">
          <h2 className="text-lg font-semibold mb-3">Recent Generations</h2>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {history.length === 0 && <p className="text-sm text-neutral-500">No generations yet</p>}
            {history.map(h => (
              <div key={h.id} className="text-xs p-2 bg-neutral-50 rounded">
                <p className="font-medium">{h.prompt}</p>
                <p className="text-neutral-500">{h.genre} • {h.bpm} BPM • {h.key} • {new Date(h.createdAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      
      <div className="space-y-4 mb-8">
        <input 
          className="w-full p-4 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          placeholder="Example: dark amapiano, 113 BPM, G minor"
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !loading && prompt && generate()}
        />
        <button 
          onClick={generate} 
          disabled={loading || !prompt}
          className="w-full bg-black text-white p-4 rounded-lg font-semibold hover:bg-neutral-800 disabled:bg-neutral-300 disabled:cursor-not-allowed"
        >
          {loading ? 'Generating...' : "Generate with Grahm's 'n' Melody"}
        </button>
      </div>

      {result && (
        <div className="border border-neutral-200 rounded-lg p-4 md:p-6">
          {result.success ? (
            <>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg md:text-xl font-semibold">Generated Files</h2>
                <button onClick={downloadMidi} className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-neutral-800">
                  Download MIDI
                </button>
              </div>
              <div className="bg-neutral-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium mb-2">Production Brief</h3>
                <pre className="text-xs text-neutral-700 whitespace-pre-wrap font-mono overflow-x-auto">{result.brief}</pre>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-200 text-xs text-neutral-500">
                Powered by Grahm's 'n' Melody Engine • ID: {result.id}
              </div>
            </>
          ) : (
            <p className="text-red-600">Error: {result.error}</p>
          )}
        </div>
      )}
      
      <footer className="mt-16 pt-8 border-t border-neutral-200 text-sm text-neutral-500">
        © 2026 Graham. All rights reserved.
      </footer>
    </main>
  )
}
