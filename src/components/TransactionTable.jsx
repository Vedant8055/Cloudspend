export default function TransactionTable({ items }) {
  return (
    <div className="overflow-x-auto rounded-2xl shadow-soft bg-white dark:bg-slate-900">
      <table className="min-w-full">
        <thead className="text-left text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
          <tr className="bg-slate-50 dark:bg-slate-800/60">
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Amount</th>
            <th className="px-4 py-3">Currency</th>
            <th className="px-4 py-3">Converted</th>
          </tr>
        </thead>
        <tbody className="text-slate-700 dark:text-slate-200">
          {items.map((t) => (
            <tr key={t.id} className="border-t border-slate-100 dark:border-slate-800 hover:bg-slate-50/60 dark:hover:bg-slate-800/60">
              <td className="px-4 py-3 whitespace-nowrap">{t.date || '-'}</td>
              <td className="px-4 py-3">{t.category}</td>
              <td className="px-4 py-3">{t.amount}</td>
              <td className="px-4 py-3">{t.currency}</td>
              <td className="px-4 py-3">{t.convertedAmount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}


