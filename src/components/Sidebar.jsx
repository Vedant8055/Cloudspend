import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  const link = ({ isActive }) => `block px-3 py-2 rounded-xl hover:bg-gray-100 ${isActive ? 'bg-gray-200 font-semibold' : ''}`
  return (
    <aside className="hidden md:block w-60 p-4">
      <div className="bg-white rounded-2xl shadow p-3 space-y-1">
        <NavLink to="/dashboard" className={link}>Dashboard</NavLink>
        <NavLink to="/transactions" className={link}>Transactions</NavLink>
        <NavLink to="/add-expense" className={link}>Add Expense</NavLink>
        <NavLink to="/settings" className={link}>Settings</NavLink>
      </div>
    </aside>
  )
}


