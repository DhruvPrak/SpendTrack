
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center">
      <p className="mb-4 font-semibold uppercase tracking-wider text-emerald-700">
        Personal Expense Management
      </p>

      <h1 className="max-w-3xl text-5xl font-bold leading-tight text-gray-900">
        Take Control of Your Money.
      </h1>

      <p className="mt-6 max-w-xl text-lg text-gray-600">
        Track your expenses, manage your budgets, and understand
        your spending habits with SpendTrack.
      </p>

      <Link
        to="/login"
        className="mt-8 rounded-lg bg-emerald-700 px-7 py-3 font-semibold text-white hover:bg-emerald-800"
      >
        Get Started
      </Link>
    </section>
  )
}

export default Hero