import React from 'react'
import CoinCard from './CoinCard'

export default function CoinList({ coins = [], onSelect }) {
  if (!coins.length) return <div>No coins found.</div>
  return (
    <div className="coin-list">
      {coins.map((c) => (
        <CoinCard key={c.id} coin={c} onClick={() => onSelect(c)} />
      ))}
    </div>
  )
}
