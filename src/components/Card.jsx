export default function Card({ title, value, highlight }) {
  return (
    <div className={`rounded-2xl p-6 shadow-soft transition-transform hover:-translate-y-0.5 ${highlight ? 'bg-gradient-to-br from-brand-600 to-accent-500 text-white' : 'bg-white dark:bg-slate-900'}`}>
      <div className={`text-sm ${highlight ? 'text-white/80' : 'text-gray-500 dark:text-slate-400'}`}>{title}</div>
      <div className={`text-2xl font-bold mt-1 ${highlight ? 'text-white' : 'text-slate-900 dark:text-slate-100'}`}>{value}</div>
    </div>
  )
}


