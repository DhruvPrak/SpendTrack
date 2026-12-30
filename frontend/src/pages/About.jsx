
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function About() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            About SpendTrack
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            SpendTrack helps individuals track expenses, manage budgets,
            and understand their spending habits through a simple
            expense management experience.
          </p>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default About
