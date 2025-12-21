const ResultsSection = ({ results }) => {
  // ✅ CASE 1: Gemini returned plain text (current setup)
  if (typeof results === 'string') {
    return (
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Estimated Launch Cost Report
        </h2>

        <pre className="whitespace-pre-wrap text-gray-700 text-sm leading-relaxed">
          {results}
        </pre>
      </div>
    )
  }

  // ✅ CASE 2: Gemini returns structured JSON (future-ready)
  return (
    <div className="space-y-6">
      {/* Startup Summary */}
      {results.summary && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Startup Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {results.summary}
          </p>
        </div>
      )}

      {/* Estimated Total Cost */}
      {results.totalCost && (
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">
            Estimated Total Launch Cost
          </h2>
          <p className="text-3xl md:text-4xl font-bold">
            {results.totalCost}
          </p>
        </div>
      )}

      {/* Cost Breakdown */}
      {results.costBreakdown && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Cost Breakdown
          </h2>
          <div className="space-y-4">
            {results.costBreakdown.technology && (
              <CostItem
                title="Technology & Development"
                cost={results.costBreakdown.technology}
                details={results.costBreakdown.technologyDetails}
              />
            )}
            {results.costBreakdown.marketing && (
              <CostItem
                title="Marketing & User Acquisition"
                cost={results.costBreakdown.marketing}
                details={results.costBreakdown.marketingDetails}
              />
            )}
            {results.costBreakdown.legal && (
              <CostItem
                title="Legal & Compliance"
                cost={results.costBreakdown.legal}
                details={results.costBreakdown.legalDetails}
              />
            )}
            {results.costBreakdown.operations && (
              <CostItem
                title="Operations & Tools"
                cost={results.costBreakdown.operations}
                details={results.costBreakdown.operationsDetails}
              />
            )}
            {results.costBreakdown.team && (
              <CostItem
                title="Team / Freelancers"
                cost={results.costBreakdown.team}
                details={results.costBreakdown.teamDetails}
              />
            )}
          </div>
        </div>
      )}

      {/* Key Assumptions */}
      {Array.isArray(results.assumptions) && results.assumptions.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Key Assumptions
          </h2>
          <ul className="space-y-2">
            {results.assumptions.map((assumption, index) => (
              <li key={index} className="flex items-start">
                <span className="text-indigo-600 mr-2">•</span>
                <span className="text-gray-700">{assumption}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Cost Reduction Tips */}
      {Array.isArray(results.tips) && results.tips.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Cost Reduction Tips
          </h2>
          <ul className="space-y-2">
            {results.tips.map((tip, index) => (
              <li key={index} className="flex items-start">
                <span className="text-green-600 mr-2">💡</span>
                <span className="text-gray-700">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

const CostItem = ({ title, cost, details }) => {
  return (
    <div className="border-l-4 border-indigo-500 pl-4">
      <div className="flex justify-between items-start mb-1">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <span className="font-bold text-indigo-600 ml-4">{cost}</span>
      </div>
      {details && (
        <p className="text-sm text-gray-600">{details}</p>
      )}
    </div>
  )
}

export default ResultsSection
