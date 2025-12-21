const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
      <p className="text-red-700 text-center">{message}</p>
    </div>
  )
}

export default ErrorMessage
