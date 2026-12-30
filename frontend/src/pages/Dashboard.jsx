
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Card from '../components/Card'

function Dashboard() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">
        <div className="mx-auto max-w-6xl">

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Expense Dashboard
              </h1>

              <p className="mt-2 text-gray-600">
                Overview of your personal finances.
              </p>
            </div>

            <button className="w-full rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800 sm:w-auto">
              + Add Expense
            </button>
          </div>

          <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Card
              title="Total Balance"
              description="₹25,000"
            />

            <Card
              title="Total Income"
              description="₹40,000"
            />

            <Card
              title="Total Expenses"
              description="₹15,000"
            />
          </section>

          <section className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              Spending Overview
            </h2>

            <p className="mt-2 text-gray-600">
              Your expense tracking dashboard is ready.
            </p>

            <div className="mt-6 flex h-40 items-center justify-center rounded-lg bg-gray-50 text-gray-400">
              Spending chart placeholder
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </>
  )
}

export default Dashboard
