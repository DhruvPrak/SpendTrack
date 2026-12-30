
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Card from '../components/Card'
import Footer from '../components/Footer'

function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50">
        <Hero />

        <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-20 md:grid-cols-3">
          <Card
            title="Track Expenses"
            description="Record and organize your daily expenses easily."
          />

          <Card
            title="Manage Budgets"
            description="Set spending limits and stay within your budget."
          />

          <Card
            title="AI Insights"
            description="Understand your spending habits with AI assistance."
          />
        </section>
      </main>

      <Footer />
    </>
  )
}

export default Home