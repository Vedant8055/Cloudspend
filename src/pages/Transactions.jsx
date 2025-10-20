import { useEffect, useState } from 'react'
import TransactionTable from '../components/TransactionTable.jsx'

export default function Transactions() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [items, setItems] = useState([])

  useEffect(() => {
    // mock until backend runs
    setItems([
      { id: 1, date: '2025-10-01', category: 'Food', amount: 200, currency: 'INR', convertedAmount: 200 },
      { id: 2, date: '2025-10-02', category: 'Travel', amount: 20, currency: 'USD', convertedAmount: 1660 },
    ])
  }, [])

  const filtered = items.filter((t) =>
    (category ? t.category === category : true) &&
    (query ? (t.category.toLowerCase().includes(query.toLowerCase())) : true)
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
      <h1 className="text-2xl font-bold text-cloudBlue-900">Transactions</h1>
      <div className="flex flex-col md:flex-row gap-3">
        <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search category..." className="border rounded-xl p-3 w-full md:w-64 focus:ring-2 focus:ring-brand-500 outline-none bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500" />
        <select value={category} onChange={(e)=>setCategory(e.target.value)} className="border rounded-xl p-3 w-full md:w-48 focus:ring-2 focus:ring-brand-500 outline-none bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100">
          <option value="">All Categories</option>
          <option>Food</option>
          <option>Travel</option>
          <option>Bills</option>
          <option>Shopping</option>
        </select>
      </div>
      <TransactionTable items={filtered} />
    </div>
  )
}


