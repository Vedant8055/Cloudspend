import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 text-white">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cloudBlue-950 to-cloudBlue-700 dark:from-slate-950 dark:to-slate-800" />
      <div className="absolute -z-10 top-20 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full blur-3xl opacity-30 bg-accent-400" />
      <div className="max-w-3xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-4 tracking-tight"
        >
          CloudSpend
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg md:text-2xl mb-8 text-white/80"
        >
          Track your money smartly across currencies
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/login" className="bg-white text-cloudBlue-900 rounded-2xl shadow-soft px-6 py-3 font-semibold hover:scale-105 transition">
            Login
          </Link>
          <Link to="/dashboard" className="rounded-2xl shadow-soft px-6 py-3 font-semibold hover:scale-105 transition bg-gradient-to-r from-brand-600 to-accent-500">
            Dashboard
          </Link>
        </motion.div>
      </div>
    </div>
  )
}


