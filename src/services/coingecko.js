import axios from 'axios'

const API = axios.create({
  baseURL: 'https://api.coingecko.com/api/v3',
  timeout: 10000,
})

export async function fetchMarkets(page = 1, perPage = 20) {
  const res = await API.get('/coins/markets', {
    params: {
      vs_currency: 'usd',
      order: 'market_cap_desc',
      per_page: perPage,
      page,
      sparkline: false,
      price_change_percentage: '24h'
    }
  })
  return res.data
}

export async function fetchCoin(id) {
  const res = await API.get(`/coins/${id}`, {
    params: {
      localization: false,
      tickers: false,
      market_data: true,
      community_data: false,
      developer_data: false,
      sparkline: false
    }
  })
  return res.data
}

export async function fetchMarketChart(id, days = 7) {
  const res = await API.get(`/coins/${id}/market_chart`, {
    params: {
      vs_currency: 'usd',
      days
    }
  })
  return res.data
}
