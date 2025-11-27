import React, { useState, useEffect } from 'react'
import CoinList from './components/CoinList'
import CoinDetails from './components/CoinDetails'
import { fetchMarkets } from './services/coingecko'

export default function App() {
  const [coins, setCoins] = useState([])
  const [selected, setSelected] = useState(null)
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [autoRefresh, setAutoRefresh] = useState(true)

  async function loadMarkets() {
    setError(null)
    setLoading(true)
    try {
      const data = await fetchMarkets(1, 50)
      setCoins(data)
      setLastUpdated(new Date())
    } catch (err) {
      setError(err.message || 'Failed to fetch')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMarkets()

    if (!autoRefresh) return
    const id = setInterval(() => loadMarkets(), 30_000) // refresh every 30s
    return () => clearInterval(id)
  }, [autoRefresh])

  const filtered = coins.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.symbol.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Crypto Price Tracker</h1>
        <div className="search">
          <input
            placeholder="Search name or symbol (e.g. bitcoin)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search coins"
          />
        </div>
      </header>

      <main>
        {error && <div className="error">{error}</div>}
        <div className="layout">
          <section className="list">
            <h2>Top coins</h2>
            <div className="list-controls" style={{display:'flex',gap:8,alignItems:'center',marginBottom:8}}>
              <button onClick={loadMarkets} disabled={loading} className="refresh">Refresh</button>
              <label style={{display:'flex',alignItems:'center',gap:8,color:'var(--muted)'}}>
                <input type="checkbox" checked={autoRefresh} onChange={(e)=>setAutoRefresh(e.target.checked)} /> Auto refresh
              </label>
              {lastUpdated && <small style={{color:'var(--muted)'}}>Last: {lastUpdated.toLocaleTimeString()}</small>}
            </div>
            {loading ? (
              <div>Loading...</div>
            ) : (
              <CoinList coins={filtered} onSelect={setSelected} />
            )}
          </section>

          <aside className="details">
            {selected ? (
              <CoinDetails id={selected.id} onBack={() => setSelected(null)} />
            ) : (
              <div className="empty">Select a coin to see details & chart</div>
            )}
          </aside>
        </div>
      </main>

      <footer className="app-footer">Data provided by CoinGecko · No API key required</footer>
    </div>
  )
}
