const InputSection = ({
  startupIdea,
  setStartupIdea,
  businessType,
  setBusinessType,
  targetMarket,
  setTargetMarket,
  onEstimate,
  loading
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 md:p-8 mb-6">
      <div className="mb-6">
        <label htmlFor="idea" className="block text-gray-700 font-semibold mb-2">
          Describe Your Startup Idea
        </label>
        <textarea
          id="idea"
          value={startupIdea}
          onChange={(e) => setStartupIdea(e.target.value)}
          placeholder="Describe your startup idea (what it does, target users, country, scale, etc.)"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
          rows="6"
          disabled={loading}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="businessType" className="block text-gray-700 font-semibold mb-2">
            Business Type
          </label>
          <select
            id="businessType"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            disabled={loading}
          >
            <option value="SaaS">SaaS</option>
            <option value="Mobile App">Mobile App</option>
            <option value="E-commerce">E-commerce</option>
            <option value="AI Tool">AI Tool</option>
            <option value="Marketplace">Marketplace</option>
          </select>
        </div>

        <div>
          <label htmlFor="targetMarket" className="block text-gray-700 font-semibold mb-2">
            Target Market
          </label>
          <select
            id="targetMarket"
            value={targetMarket}
            onChange={(e) => setTargetMarket(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            disabled={loading}
          >
            <option value="India">India</option>
            <option value="Global">Global</option>
          </select>
        </div>
      </div>

      <button
        onClick={onEstimate}
        disabled={!startupIdea.trim() || loading}
        className="w-full bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {loading ? 'Estimating...' : 'Estimate Launch Cost'}
      </button>
    </div>
  )
}

export default InputSection
