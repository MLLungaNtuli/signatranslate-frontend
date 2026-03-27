import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { InputText } from 'primereact/inputtext'
import { Password } from 'primereact/password'
import { Button } from 'primereact/button'
import { Card } from 'primereact/card'
import { Message } from 'primereact/message'
import API from '../services/api'

const Login = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await API.post('/auth/login', { email, password })
      login(response.data.user, response.data.token)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex justify-content-center align-items-center min-h-screen bg-gray-50 p-4">
      <Card className="w-full max-w-md shadow-lg p-6 border-round-lg">
        {/* Header / Branding */}
        <div className="text-center mb-6">
          <i className="pi pi-language text-5xl text-primary mb-2"></i>
          <h1 className="text-3xl font-bold text-gray-800">SignaTranslate</h1>
          <p className="text-gray-500 mt-1">Sign Language Translation Platform</p>
        </div>

        {/* Form Title */}
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Welcome Back</h2>
        <p className="text-sm text-gray-500 mb-4">
          Enter your credentials to access your dashboard
        </p>

        {/* Error Message */}
        {error && <Message severity="error" text={error} className="mb-4" />}

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="field mb-4">
            <label htmlFor="email" className="block mb-2 text-gray-600 font-medium">
              Email Address
            </label>
            <InputText
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-1 border-gray-300 p-3 border-round-md"
              placeholder="you@example.com"
              required
            />
          </div>

          {/* Password */}
          <div className="field mb-5">
            <label htmlFor="password" className="block mb-2 text-gray-600 font-medium">
              Password
            </label>
            <Password
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              feedback={false}
              toggleMask
              placeholder="Enter your password"
              className="w-full border-1 border-gray-300 p-3 border-round-md"
              required
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            label={loading ? 'Logging in...' : 'Login'}
            icon="pi pi-sign-in"
            className="w-full mb-4 p-button-rounded p-button-primary"
            loading={loading}
          />

          {/* Links */}
          <div className="text-center text-sm text-gray-500">
            <span>
              Don't have an account?{' '}
              <Link to="/register" className="text-primary font-medium hover:underline">
                Register here
              </Link>
            </span>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default Login