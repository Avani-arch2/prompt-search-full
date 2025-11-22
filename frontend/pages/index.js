import { useEffect, useState, useCallback } from 'react'
import Layout from '../components/Layout'
import SearchBar from '../components/SearchBar'
import PromptCard from '../components/PromptCard'

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://127.0.0.1:8000'

export default function Home() {
  const [results, setResults] = useState([])
  const [query, setQuery] = useState('')
  const [trending, setTrending] = useState([])

  const fetchSearch = useCallback(async (q) => {
    try {
      const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(q)}&limit=50`)
      const data = await res.json()
      setResults(data.results || [])
    } catch (e) {
      console.error(e)
    }
  }, [])

  const fetchNiche = async (cat) => {
    try {
      const res = await fetch(`${API_BASE}/niche/${encodeURIComponent(cat)}?limit=50`)
      const data = await res.json()
      setResults(data.results || [])
    } catch (e) {
      console.error(e)
    }
  }

  const fetchTrending = async () => {
    try {
      const res = await fetch(`${API_BASE}/trending?limit=10`)
      const data = await res.json()
      setTrending(data.results || [])
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => { fetchTrending() }, [])

  useEffect(() => {
    const delay = setTimeout(() => {
      if (query.length >= 2) fetchSearch(query)
      else setResults([])
    }, 300)
    return () => clearTimeout(delay)
  }, [query, fetchSearch])

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard')
  }

  const handleUpvote = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/upvote/${id}`, { method: 'POST' })
      const data = await res.json()
      alert('Upvoted! New score: ' + data.score)
      fetchTrending()
    } catch (e) {
      console.error(e)
    }
  }

  const niches = ['marketing','coding','business','design','education','productivity','creative','research','health','finance','general']

  return (
    <Layout>
      <SearchBar onSearch={(q)=>{ setQuery(q); }} />
      <div className='mt-4 flex gap-2 overflow-x-auto pb-2'>
        {niches.map(n => (
          <button key={n} onClick={() => fetchNiche(n)} className='px-3 py-1 bg-gray-100 rounded-md text-sm'>{n}</button>
        ))}
        <button onClick={() => { fetchTrending(); }} className='px-3 py-1 bg-yellow-100 rounded-md text-sm'>Trending</button>
      </div>

      <div className='mt-6'>
        {results.length === 0 && <div className='text-gray-500'>No results — try searching or select a niche.</div>}
        {results.map(r => (
          <PromptCard key={r.id} p={r} onCopy={handleCopy} onUpvote={handleUpvote} />
        ))}
      </div>

      <aside className='mt-8'>
        <h2 className='text-lg font-semibold mb-2'>Trending</h2>
        {trending.map(t => <div key={t.id} className='mb-2 border rounded p-2 bg-white'>{t.prompt.slice(0, 120)}...</div>)}
      </aside>
    </Layout>
  )
}
