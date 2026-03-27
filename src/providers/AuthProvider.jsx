import React, { useState, useCallback } from 'react'
import { AuthContext } from '../context/AuthContext'

// Lazy initial state: read localStorage only once during initialization
const getInitialUser = () => {
  const storedUser = localStorage.getItem('user')
  if (storedUser) {
    try {
      return JSON.parse(storedUser)
    } catch (err) {
      console.error('Failed to parse user:', err)
      localStorage.removeItem('user')
      return null
    }
  }
  return null
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getInitialUser)
  const [token, setToken] = useState(() => localStorage.getItem('token'))

  const login = useCallback((userData, tokenData) => {
    setUser(userData)
    setToken(tokenData)
    localStorage.setItem('user', JSON.stringify(userData))
    localStorage.setItem('token', tokenData)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    sessionStorage.clear()
  }, [])

  const value = {
    user,
    token,
    login,
    logout,
    isAuthenticated: !!user && !!token,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}