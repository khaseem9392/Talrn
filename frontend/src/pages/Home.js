export default function Home() {
  return (
    <main className="max-w-6xl mx-auto p-6">
      <section className="grid md:grid-cols-2 gap-6 items-center py-12">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">Talrn — Learn & Hire</h1>
          <p className="mt-4 text-gray-700">Mission-driven platform to help people get job-ready skills with real projects and mentorship.</p>
          <a href="/join" className="inline-block mt-6 bg-blue-600 text-white py-2 px-4 rounded">Get Started</a>
        </div>
        <div>
          <div className="w-full h-64 bg-gradient-to-r from-blue-200 to-blue-400 rounded-lg flex items-center justify-center text-white">Hero Image</div>
        </div>
      </section>

      <section className="py-8">
        <h2 className="text-2xl font-semibold">What we offer</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded shadow">Skill-based projects</div>
          <div className="bg-white p-6 rounded shadow">Mentorship</div>
          <div className="bg-white p-6 rounded shadow">Job readiness</div>
        </div>
      </section>

      <section className="py-8">
        <h2 className="text-2xl font-semibold">Trusted by</h2>
        <div className="mt-4 flex space-x-4">
          <div className="bg-white p-4 rounded shadow">Company A</div>
          <div className="bg-white p-4 rounded shadow">Company B</div>
          <div className="bg-white p-4 rounded shadow">Company C</div>
        </div>
      </section>

      <footer className="mt-12 py-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Talrn Clone. Made for assessment.
      </footer>
    </main>
  );
}
