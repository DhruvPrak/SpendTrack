
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Card from '../components/Card'

function Dashboard() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold text-gray-900">
            Expense Dashboard
          </h1>

          <p className="mt-2 text-gray-600">
            Overview of your personal finances.
          </p>

          <section className="mt-10 grid gap-6 md:grid-cols-3">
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
        </div>
      </main>

      <Footer />
    </>
  )
}

export default Dashboard
