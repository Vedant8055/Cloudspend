import { NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'

const navLinkClass = ({ isActive }) =>
  `px-3 py-2 rounded-xl text-sm transition-colors
   ${isActive
      ? 'bg-brand-100 text-brand-700 font-semibold dark:bg-slate-800 dark:text-white'
      : 'text-slate-600 dark:text-slate-300'}
   hover:bg-brand-50/60 dark:hover:bg-slate-800`

export default function NavBar() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    const isDark = stored ? stored === 'dark' : prefersDark
    setDark(isDark)
    document.documentElement.classList.toggle('dark', isDark)
  }, [])

  function toggleTheme() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-md shadow-soft dark:bg-slate-900/70">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-brand-600 to-accent-500" />
          <div className="text-cloudBlue-900 dark:text-white font-bold text-xl">CloudSpend</div>
        </div>
        <div className="flex items-center gap-2">
          <NavLink to="/" className={navLinkClass}>Home</NavLink>
          <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>
          <NavLink to="/transactions" className={navLinkClass}>Transactions</NavLink>
          <NavLink to="/add-expense" className={navLinkClass}>Add Expense</NavLink>
          <NavLink to="/settings" className={navLinkClass}>Settings</NavLink>
          <NavLink to="/login" className={navLinkClass}>Login</NavLink>
          <button onClick={toggleTheme} className="ml-2 px-3 py-2 text-sm rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
            {dark ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>
    </nav>
  )
}


