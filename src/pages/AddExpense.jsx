import { useState } from 'react'
import FormInput from '../components/FormInput.jsx'
import { addTransaction } from '../api/transactions.js'

export default function AddExpense() {
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [category, setCategory] = useState('Food')
  const [notes, setNotes] = useState('')
  const [file, setFile] = useState(null)
  const [toast, setToast] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    await addTransaction({ amount: Number(amount), currency, category, notes, file })
    setToast('Expense added successfully')
    setAmount('')
    setNotes('')
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-cloudBlue-900 mb-4">Add Expense</h1>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-2xl shadow-soft p-6 space-y-4">
        <FormInput label="Amount" type="number" value={amount} onChange={(e)=>setAmount(e.target.value)} placeholder="0" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Currency</label>
            <select value={currency} onChange={(e)=>setCurrency(e.target.value)} className="w-full border rounded-xl p-3 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100">
              <option>USD</option>
              <option>INR</option>
              <option>EUR</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Category</label>
            <select value={category} onChange={(e)=>setCategory(e.target.value)} className="w-full border rounded-xl p-3 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100">
              <option>Food</option>
              <option>Travel</option>
              <option>Bills</option>
              <option>Shopping</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm mb-1">Notes</label>
          <textarea value={notes} onChange={(e)=>setNotes(e.target.value)} className="w-full border rounded-xl p-3 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500" rows={3} placeholder="Optional" />
        </div>
        <div>
          <label className="block text-sm mb-1">Receipt (file)</label>
          <input type="file" onChange={(e)=>setFile(e.target.files?.[0] || null)} className="w-full" />
        </div>
        <button className="rounded-xl px-4 py-2 hover:scale-105 transition bg-gradient-to-r from-brand-600 to-accent-500 text-white">Submit</button>
        {toast && (
          <div className="mt-2 text-green-700 bg-green-100 border border-green-200 rounded-xl px-3 py-2">{toast}</div>
        )}
      </form>
    </div>
  )
}


