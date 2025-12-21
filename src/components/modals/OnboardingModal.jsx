import { useState } from 'react'

const OnboardingModal = ({ onComplete }) => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    startupStage: '',
    budgetRange: '',
    teamSize: ''
  })

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleComplete = () => {
    localStorage.setItem('onboardingData', JSON.stringify(formData))
    localStorage.setItem('isFirstTime', 'false')
    onComplete()
  }

  const isStepValid = () => {
    if (step === 1) return formData.startupStage !== ''
    if (step === 2) return formData.budgetRange !== ''
    if (step === 3) return formData.teamSize !== ''
    return false
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 transform transition-all">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to VentureScope AI</h2>
          <p className="text-gray-600">Let's personalize your experience</p>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Step {step} of 3</span>
            <span className="text-sm font-medium text-indigo-600">{Math.round((step / 3) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="mb-8">
          {step === 1 && (
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                What stage is your startup in?
              </label>
              <div className="space-y-3">
                {['Idea', 'MVP', 'Launched'].map((stage) => (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => handleInputChange('startupStage', stage)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      formData.startupStage === stage
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{stage}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                What's your estimated budget range?
              </label>
              <div className="space-y-3">
                {[
                  'Under $10,000',
                  '$10,000 - $50,000',
                  '$50,000 - $100,000',
                  'Over $100,000'
                ].map((budget) => (
                  <button
                    key={budget}
                    type="button"
                    onClick={() => handleInputChange('budgetRange', budget)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      formData.budgetRange === budget
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{budget}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                How many people are on your team?
              </label>
              <div className="space-y-3">
                {[
                  'Just me',
                  '2-5 people',
                  '6-10 people',
                  'More than 10'
                ].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => handleInputChange('teamSize', size)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      formData.teamSize === size
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{size}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3">
          {step > 1 && (
            <button
              type="button"
              onClick={handleBack}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all"
            >
              Back
            </button>
          )}
          <button
            type="button"
            onClick={step === 3 ? handleComplete : handleNext}
            disabled={!isStepValid()}
            className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
          >
            {step === 3 ? 'Get Started' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default OnboardingModal