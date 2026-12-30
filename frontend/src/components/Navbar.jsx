
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b border-gray-200 bg-white px-8 py-4">
      <Link to="/" className="text-2xl font-bold text-emerald-700">
        SpendTrack
      </Link>

      <div className="flex items-center gap-6">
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
    </nav>
  )
}

export default Navbar