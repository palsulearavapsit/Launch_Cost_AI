export const isAuthenticated = () => {
  return localStorage.getItem('isAuthenticated') === 'true'
}

export const getUser = () => {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}

export const setUser = (userData) => {
  localStorage.setItem('user', JSON.stringify(userData))
}

export const logout = () => {
  localStorage.removeItem('isAuthenticated')
  localStorage.removeItem('user')
  localStorage.removeItem('isFirstTime')
  localStorage.removeItem('onboardingData')
}

export const isFirstTimeUser = () => {
  return localStorage.getItem('isFirstTime') === 'true'
}

export const markOnboardingComplete = () => {
  localStorage.setItem('isFirstTime', 'false')
}