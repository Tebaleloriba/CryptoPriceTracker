import React from 'react'

export default function CoinCard({ coin, onClick }) {
  return (
    <article className="coin-card" onClick={onClick} role="button" tabIndex={0}>
      <div className="left">
        <div className="rank">#{coin.market_cap_rank}</div>
        <img src={coin.image} alt={coin.name} width={36} height={36} />
        <div className="meta">
          <div className="name">{coin.name}</div>
          <div className="symbol">{coin.symbol.toUpperCase()}</div>
        </div>
      </div>

      <div className="right">
        <div className="price">${coin.current_price.toLocaleString()}</div>
        <div className={`chg ${coin.price_change_percentage_24h >= 0 ? 'pos' : 'neg'}`}>
          {coin.price_change_percentage_24h?.toFixed(2)}%
        </div>
      </div>
    </article>
  )
}
