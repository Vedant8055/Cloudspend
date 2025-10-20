import Card from '../components/Card.jsx'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { Link } from 'react-router-dom'

const data = [
  { name: 'Food', value: 400 },
  { name: 'Travel', value: 300 },
  { name: 'Bills', value: 300 },
  { name: 'Shopping', value: 200 },
]
const COLORS = ['#1c4f8a', '#103b66', '#0a2540', '#4f46e5']

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-cloudBlue-900 mb-4">Welcome back</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card title="Total Income" value="$5,200" highlight />
        <Card title="Total Expenses" value="$3,150" />
        <Card title="Balance" value="$2,050" />
      </div>
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-soft p-6">
        <h2 className="font-semibold mb-4">Spending breakdown</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" outerRadius={100} fill="#8884d8" label>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-6">
          <Link to="/add-expense" className="inline-block bg-cloudBlue-800 text-white rounded-xl px-4 py-2 hover:scale-105 transition">Add New Expense</Link>
        </div>
      </div>
    </div>
  )
}


