const LoadingState = () => {
  return (
    <div className="bg-white rounded-lg shadow-md p-8 text-center">
      <div className="flex justify-center mb-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
      <p className="text-lg text-gray-700">Analyzing your startup idea...</p>
    </div>
  )
}

export default LoadingState
