import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span className="text-xl font-bold text-gray-900">VentureScope AI</span>
          </div>
          <button
            onClick={() => navigate('/auth')}
            className="text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Login
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Estimate Your Startup's<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
            Launch Costs in Seconds
          </span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Get AI-powered cost estimates for your startup idea. Understand what it takes to bring your vision to life with detailed breakdowns and actionable insights.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/auth')}
            className="bg-indigo-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-lg"
          >
            Get Started Free
          </button>
          <button
            onClick={() => {
              document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })
            }}
            className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-all border-2 border-indigo-600"
          >
            See How It Works
          </button>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Three simple steps to get your startup cost estimate
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">1. Describe Your Idea</h3>
              <p className="text-gray-600">
                Tell us about your startup idea, target market, and business type in a simple form.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">2. AI Analysis</h3>
              <p className="text-gray-600">
                Our AI analyzes your idea and generates a comprehensive cost breakdown in seconds.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">3. Get Detailed Insights</h3>
              <p className="text-gray-600">
                Receive itemized costs, assumptions, and tips to reduce your launch expenses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Example Estimate Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
          See What You'll Get
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
          Comprehensive cost breakdown tailored to your startup
        </p>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Example: SaaS Platform</h3>
            <p className="text-gray-700 leading-relaxed">
              A project management tool for remote teams with real-time collaboration features, targeting the Indian market.
            </p>
          </div>

          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white mb-6">
            <h4 className="text-lg font-semibold mb-2">Estimated Total Launch Cost</h4>
            <p className="text-4xl font-bold">$15,000 - $45,000</p>
          </div>

          <div className="space-y-4">
            <div className="border-l-4 border-indigo-500 pl-4">
              <div className="flex justify-between items-start mb-1">
                <h5 className="font-semibold text-gray-900">Technology & Development</h5>
                <span className="font-bold text-indigo-600">$8,000 - $20,000</span>
              </div>
              <p className="text-sm text-gray-600">Frontend, backend, database, cloud hosting setup</p>
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              <div className="flex justify-between items-start mb-1">
                <h5 className="font-semibold text-gray-900">Marketing & User Acquisition</h5>
                <span className="font-bold text-purple-600">$3,000 - $10,000</span>
              </div>
              <p className="text-sm text-gray-600">Social media ads, content marketing, SEO</p>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <div className="flex justify-between items-start mb-1">
                <h5 className="font-semibold text-gray-900">Legal & Compliance</h5>
                <span className="font-bold text-blue-600">$2,000 - $5,000</span>
              </div>
              <p className="text-sm text-gray-600">Business registration, terms of service, privacy policy</p>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <div className="flex justify-between items-start mb-1">
                <h5 className="font-semibold text-gray-900">Operations & Tools</h5>
                <span className="font-bold text-green-600">$1,000 - $5,000</span>
              </div>
              <p className="text-sm text-gray-600">Project management, communication, analytics tools</p>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <div className="flex justify-between items-start mb-1">
                <h5 className="font-semibold text-gray-900">Team / Freelancers</h5>
                <span className="font-bold text-orange-600">$1,000 - $5,000</span>
              </div>
              <p className="text-sm text-gray-600">Designers, developers, content writers</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-center text-gray-600">
              💡 <span className="font-semibold">Pro Tip:</span> Start with a lean MVP to reduce initial costs by 40-60%
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Estimate Your Startup Costs?
          </h2>
          <p className="text-xl text-white opacity-90 mb-8">
            Join hundreds of founders who've used VentureScope AI to plan their launch
          </p>
          <button
            onClick={() => navigate('/auth')}
            className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Your Free Estimate
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span className="text-lg font-bold">VentureScope AI</span>
            </div>
            <p className="text-gray-400 mb-2">Built by Arav Palsule</p>
            <p className="text-gray-400 text-sm">Phone: 983306765</p>
            <p className="text-gray-400 text-sm">Email: palsulearav934@gmail.com</p>
            <p className="text-gray-500 text-xs mt-6">© 2025 VentureScope AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home