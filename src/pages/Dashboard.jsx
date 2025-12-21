import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import OnboardingModal from '../components/modals/OnboardingModal'
import EstimationModal from '../components/modals/EstimationModal'

const Dashboard = () => {
  const navigate = useNavigate()
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [showEstimationModal, setShowEstimationModal] = useState(false)
  const [user, setUser] = useState(null)
  const [estimationData, setEstimationData] = useState(null)
  const [estimationHistory, setEstimationHistory] = useState([])

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}')
    setUser(userData)

    const isFirstTime = localStorage.getItem('isFirstTime') === 'true'
    if (isFirstTime) {
      setShowOnboarding(true)
    }

    const savedEstimation = localStorage.getItem('latestEstimation')
    if (savedEstimation) {
      setEstimationData(JSON.parse(savedEstimation))
    }

    const history = localStorage.getItem('estimationHistory')
    if (history) {
      setEstimationHistory(JSON.parse(history))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('user')
    navigate('/auth')
  }

  const handleEstimationSuccess = (apiData, formData) => {
    const newEstimation = {
      id: Date.now(),
      startupName: formData.idea.substring(0, 50),
      fullIdea: formData.idea,
      businessType: formData.businessType,
      targetMarket: formData.targetMarket,
      summary: apiData.summary,
      totalCost: apiData.totalCost,
      costBreakdown: apiData.costBreakdown,
      assumptions: apiData.assumptions,
      tips: apiData.tips,
      timestamp: new Date().toISOString()
    }
    
    setEstimationData(newEstimation)
    localStorage.setItem('latestEstimation', JSON.stringify(newEstimation))

    const history = JSON.parse(localStorage.getItem('estimationHistory') || '[]')
    const updatedHistory = [newEstimation, ...history]
    localStorage.setItem('estimationHistory', JSON.stringify(updatedHistory))
    setEstimationHistory(updatedHistory)
  }

  const handleLoadHistoryItem = (item) => {
    setEstimationData(item)
    localStorage.setItem('latestEstimation', JSON.stringify(item))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNewEstimation = () => {
    setEstimationData(null)
    localStorage.removeItem('latestEstimation')
    setShowEstimationModal(true)
  }

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all estimation history? This action cannot be undone.')) {
      localStorage.removeItem('estimationHistory')
      setEstimationHistory([])
    }
  }

  const mockEstimate = {
    startupName: 'Project Manager Pro',
    businessType: 'SaaS',
    targetMarket: 'India',
    totalCost: '$15,000 - $45,000',
    costBreakdown: [
      {
        category: 'Technology & Development',
        amount: '$8,000 - $20,000',
        color: 'indigo',
        description: 'Frontend, backend, database setup, cloud hosting'
      },
      {
        category: 'Marketing & User Acquisition',
        amount: '$3,000 - $10,000',
        color: 'purple',
        description: 'Social media campaigns, SEO, content marketing'
      },
      {
        category: 'Legal & Compliance',
        amount: '$2,000 - $5,000',
        color: 'blue',
        description: 'Business registration, terms of service, privacy policy'
      },
      {
        category: 'Operations & Tools',
        amount: '$1,000 - $5,000',
        color: 'green',
        description: 'Project management tools, analytics, communication platforms'
      },
      {
        category: 'Team / Freelancers',
        amount: '$1,000 - $5,000',
        color: 'orange',
        description: 'Design, development, content creation resources'
      }
    ],
    assumptions: [
      'Targeting Indian market with localized pricing',
      'MVP launch within 3-4 months',
      'Team of 2-3 co-founders',
      'Using cloud infrastructure (AWS/GCP)',
      'Focusing on organic growth initially'
    ],
    tips: [
      'Start with a lean MVP to validate your idea',
      'Use no-code tools for landing pages',
      'Leverage free tier cloud services initially',
      'Focus on one core feature that solves a real problem',
      'Build in public to generate early interest'
    ]
  }

  const displayData = estimationData || mockEstimate

  const getColorClasses = (color) => {
    const colors = {
      indigo: 'border-indigo-500 text-indigo-600',
      purple: 'border-purple-500 text-purple-600',
      blue: 'border-blue-500 text-blue-600',
      green: 'border-green-500 text-green-600',
      orange: 'border-orange-500 text-orange-600'
    }
    return colors[color] || 'border-gray-500 text-gray-600'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {showOnboarding && (
        <OnboardingModal onComplete={() => setShowOnboarding(false)} />
      )}

      {showEstimationModal && (
        <EstimationModal
          onClose={() => setShowEstimationModal(false)}
          onSuccess={handleEstimationSuccess}
        />
      )}

      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span className="text-xl font-bold text-gray-900">VentureScope AI</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Welcome, {user?.name || user?.email || 'User'}</span>
            <button
              onClick={() => navigate('/settings')}
              className="text-gray-600 hover:text-gray-900"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">
            {estimationData ? 'Your latest startup cost estimation' : 'Example cost estimation (Click "New Estimation" to create your own)'}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{displayData.startupName}</h2>
              <div className="flex gap-4 text-sm text-gray-600">
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  {displayData.businessType}
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {displayData.targetMarket}
                </span>
              </div>
            </div>
            <button 
              onClick={handleNewEstimation}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-all"
            >
              New Estimation
            </button>
          </div>

          {estimationData?.summary ? (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  AI-Generated Summary
                </h3>
                <p className="text-gray-700">{estimationData.summary}</p>
              </div>

              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white">
                <h3 className="text-lg font-semibold mb-2">Estimated Total Launch Cost</h3>
                <p className="text-4xl font-bold">{estimationData.totalCost}</p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Cost Breakdown</h3>
                <div className="space-y-4">
                  {estimationData.costBreakdown.technology && (
                    <div className="border-l-4 border-indigo-500 pl-4">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-semibold text-gray-900">Technology & Development</h4>
                        <span className="font-bold text-indigo-600">{estimationData.costBreakdown.technology}</span>
                      </div>
                    </div>
                  )}
                  {estimationData.costBreakdown.marketing && (
                    <div className="border-l-4 border-purple-500 pl-4">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-semibold text-gray-900">Marketing & User Acquisition</h4>
                        <span className="font-bold text-purple-600">{estimationData.costBreakdown.marketing}</span>
                      </div>
                    </div>
                  )}
                  {estimationData.costBreakdown.legal && (
                    <div className="border-l-4 border-blue-500 pl-4">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-semibold text-gray-900">Legal & Compliance</h4>
                        <span className="font-bold text-blue-600">{estimationData.costBreakdown.legal}</span>
                      </div>
                    </div>
                  )}
                  {estimationData.costBreakdown.operations && (
                    <div className="border-l-4 border-green-500 pl-4">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-semibold text-gray-900">Operations & Tools</h4>
                        <span className="font-bold text-green-600">{estimationData.costBreakdown.operations}</span>
                      </div>
                    </div>
                  )}
                  {estimationData.costBreakdown.team && (
                    <div className="border-l-4 border-orange-500 pl-4">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-semibold text-gray-900">Team / Freelancers</h4>
                        <span className="font-bold text-orange-600">{estimationData.costBreakdown.team}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Key Assumptions</h3>
                  <ul className="space-y-3">
                    {estimationData.assumptions.map((assumption, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-indigo-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-gray-700">{assumption}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Cost Reduction Tips</h3>
                  <ul className="space-y-3">
                    {estimationData.tips.map((tip, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                        <span className="text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white mb-6">
                <h3 className="text-lg font-semibold mb-2">Estimated Total Launch Cost</h3>
                <p className="text-4xl font-bold">{displayData.totalCost}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Cost Breakdown</h3>
                <div className="space-y-4">
                  {displayData.costBreakdown.map((item, index) => (
                    <div key={index} className={`border-l-4 pl-4 ${getColorClasses(item.color).split(' ')[0]}`}>
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-semibold text-gray-900">{item.category}</h4>
                        <span className={`font-bold ${getColorClasses(item.color).split(' ')[1]}`}>
                          {item.amount}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {!estimationData?.aiResponse && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Key Assumptions</h3>
              <ul className="space-y-3">
                {displayData.assumptions.map((assumption, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-indigo-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700">{assumption}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Cost Reduction Tips</h3>
              <ul className="space-y-3">
                {displayData.tips.map((tip, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {estimationHistory.length > 0 && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Estimation History</h2>
              <button
                onClick={handleClearHistory}
                className="text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Clear History
              </button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {estimationHistory.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleLoadHistoryItem(item)}
                  className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition-all text-left border-2 border-transparent hover:border-indigo-200"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 line-clamp-1 flex-1">
                      {item.fullIdea || item.startupName}
                    </h3>
                    <span className="text-xs text-gray-500 ml-2 flex-shrink-0">
                      {new Date(item.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                    <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded">
                      {item.businessType}
                    </span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
                      {item.targetMarket}
                    </span>
                  </div>
                  <div className="text-lg font-bold text-indigo-600">
                    {item.totalCost}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default Dashboard