import { useState } from 'react'

export default function Settings() {
  const [currency, setCurrency] = useState('USD')
  const [budget, setBudget] = useState('')

  function handleSave(e) {
    e.preventDefault()
    // mock save
    alert('Settings saved (mock)')
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-cloudBlue-900 mb-4">Settings</h1>
      <form onSubmit={handleSave} className="bg-white dark:bg-slate-900 rounded-2xl shadow-soft p-6 space-y-4">
        <div>
          <label className="block text-sm mb-1">Preferred currency</label>
          <select value={currency} onChange={(e)=>setCurrency(e.target.value)} className="w-full border rounded-xl p-3 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100">
            <option>USD</option>
            <option>INR</option>
            <option>EUR</option>
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1">Monthly budget</label>
          <input value={budget} onChange={(e)=>setBudget(e.target.value)} type="number" className="w-full border rounded-xl p-3 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100" />
        </div>
        <button className="rounded-xl px-4 py-2 hover:scale-105 transition bg-gradient-to-r from-brand-600 to-accent-500 text-white">Save</button>
      </form>
    </div>
  )
}


