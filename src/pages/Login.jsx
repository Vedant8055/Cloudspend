import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cloudBlue-950 to-cloudBlue-700 dark:from-slate-950 dark:to-slate-800" />
      <div className="w-full max-w-md bg-white/90 dark:bg-slate-900/80 backdrop-blur rounded-2xl shadow-glass p-6">
        <h2 className="text-2xl font-bold mb-6 text-cloudBlue-900">Welcome back</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-cloudBlue-700" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input value={password} onChange={(e)=>setPassword(e.target.value)} type="password" className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-cloudBlue-700" placeholder="••••••••" />
          </div>
          <button className="w-full rounded-xl py-3 font-semibold hover:scale-105 transition bg-gradient-to-r from-brand-600 to-accent-500 text-white">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}


