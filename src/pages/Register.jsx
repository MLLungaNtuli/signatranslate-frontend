import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { InputText } from 'primereact/inputtext'
import { Button } from 'primereact/button'
import { Card } from 'primereact/card'
import { Message } from 'primereact/message'
import API from '../services/api'

const Register = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    try {
      const response = await API.post('/auth/register', {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      })
      login(response.data.user, response.data.token)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex justify-content-center align-items-center min-h-screen p-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-4">
          <i className="pi pi-language text-4xl text-primary mb-3"></i>
          <h1 className="text-2xl font-bold">SignaTranslate</h1>
          <p className="text-gray-600">Create your account</p>
        </div>

        <h2 className="text-xl font-semibold mb-4">Register</h2>

        {error && (
          <Message severity="error" text={error} className="mb-4" />
        )}

        <form onSubmit={handleSubmit}>
          <div className="field mb-3">
            <label htmlFor="username" className="block mb-2">Username</label>
            <InputText
              id="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full"
              required
            />
          </div>

          <div className="field mb-3">
            <label htmlFor="email" className="block mb-2">Email</label>
            <InputText
              id="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full"
              required
            />
          </div>

          <div className="field mb-3">
            <label htmlFor="password" className="block mb-2">Password</label>
            <InputText
              id="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full"
              required
            />
          </div>

          <div className="field mb-4">
            <label htmlFor="confirmPassword" className="block mb-2">Confirm Password</label>
            <InputText
              id="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full"
              required
            />
          </div>

          <Button
            type="submit"
            label={loading ? 'Creating account...' : 'Register'}
            icon="pi pi-user-plus"
            className="w-full mb-3"
            loading={loading}
          />

          <div className="text-center">
            <Link to="/login" className="text-primary no-underline">
              Already have an account? Login here
            </Link>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default Register