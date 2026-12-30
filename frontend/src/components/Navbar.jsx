
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="border-b border-gray-200 bg-white px-4 py-4 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">

        <Link to="/" className="text-2xl font-bold text-emerald-700">
          SpendTrack
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm sm:text-base">
          <Link to="/" className="text-gray-600 hover:text-emerald-700">
            Home
          </Link>

          <Link to="/about" className="text-gray-600 hover:text-emerald-700">
            About
          </Link>

          <Link to="/dashboard" className="text-gray-600 hover:text-emerald-700">
            Dashboard
          </Link>

          <Link
            to="/login"
            className="rounded-lg bg-emerald-700 px-5 py-2 text-white hover:bg-emerald-800"
          >
            Login
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
