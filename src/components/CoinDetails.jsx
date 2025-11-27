import React, { useEffect, useState } from 'react'
import { Line } from 'react-chartjs-2'
import { fetchMarketChart, fetchCoin } from '../services/coingecko'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

export default function CoinDetails({ id, onBack }) {
  const [chartData, setChartData] = useState(null)
  const [coin, setCoin] = useState(null)
  const [days, setDays] = useState(7)
  const [error, setError] = useState(null)

  useEffect(() => {
    setError(null)
    fetchCoin(id)
      .then(setCoin)
      .catch((e) => setError(e.message))

    fetchMarketChart(id, days)
      .then((data) => {
        const labels = data.prices.map((p) => new Date(p[0]).toLocaleString())
        const prices = data.prices.map((p) => p[1])
        setChartData({ labels, prices })
      })
      .catch((e) => setError(e.message))
  }, [id, days])

  if (error) return <div className="error">{error}</div>
  if (!coin || !chartData) return <div>Loading details…</div>

  const data = {
    labels: chartData.labels,
    datasets: [
      {
        label: `${coin.name} price (USD)`,
        data: chartData.prices,
        borderColor: 'rgb(34, 202, 236)',
        backgroundColor: 'rgba(34,202,236,0.2)'
      }
    ]
  }

  return (
    <div className="coin-details">
      <div className="details-header">
        <button onClick={onBack} className="back">◀ Back</button>
        <div className="title">
          <img src={coin.image.small} width={28} height={28} alt={coin.name} />
          <div>
            <div className="name">{coin.name}</div>
            <div className="symbol">{coin.symbol.toUpperCase()}</div>
          </div>
        </div>
      </div>

      <div className="price-rows">
        <div>Current: <strong>${coin.market_data.current_price.usd.toLocaleString()}</strong></div>
        <div>Market Cap: ${coin.market_data.market_cap.usd.toLocaleString()}</div>
        <div>24h Vol: ${coin.market_data.total_volume.usd.toLocaleString()}</div>
      </div>

      <div className="chart-controls">
        <label>Range:</label>
        <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
          <option value={1}>1d</option>
          <option value={7}>7d</option>
          <option value={30}>30d</option>
          <option value={90}>90d</option>
          <option value={365}>1y</option>
        </select>
      </div>

      <div className="chart">
        <Line data={data} options={{ maintainAspectRatio: false }} />
      </div>

      <section className="desc">
        <h3>About</h3>
        <div dangerouslySetInnerHTML={{ __html: coin.description.en?.slice(0, 1000) || 'No description' }} />
      </section>
    </div>
  )
}
