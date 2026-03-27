import React, { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { Card } from 'primereact/card'
import { InputText } from 'primereact/inputtext'
import { Button } from 'primereact/button'
import { Message } from 'primereact/message'
import API from '../services/api'

const Profile = () => {
  const { user, login } = useAuth()
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    full_name: user?.full_name || '',
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await API.get('/users/profile')
      setFormData({
        username: response.data.user.username,
        email: response.data.user.email,
        full_name: response.data.user.full_name || '',
      })
    } catch (error) {
      console.error('Failed to fetch profile:', error)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      await API.put('/users/profile', {
        username: formData.username,
        full_name: formData.full_name,
      })
      
      // Update user in context
      const updatedUser = { ...user, username: formData.username, full_name: formData.full_name }
      login(updatedUser, localStorage.getItem('token'))
      
      setMessage({
        severity: 'success',
        text: 'Profile updated successfully',
      })
    } catch (error) {
      setMessage({
        severity: 'error',
        text: error.response?.data?.message || 'Failed to update profile',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>
      
      <div className="grid">
        <div className="col-12 md:col-6">
          <Card title="Profile Information">
            {message && (
              <Message severity={message.severity} text={message.text} className="mb-3" />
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
                  disabled
                  className="w-full"
                />
                <small className="text-gray-500">Email cannot be changed</small>
              </div>
              
              <div className="field mb-4">
                <label htmlFor="full_name" className="block mb-2">Full Name</label>
                <InputText
                  id="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  className="w-full"
                />
              </div>
              
              <Button
                type="submit"
                label={loading ? 'Updating...' : 'Update Profile'}
                icon="pi pi-save"
                loading={loading}
                className="w-full"
              />
            </form>
          </Card>
        </div>
        
        <div className="col-12 md:col-6">
          <Card title="Account Statistics">
            <div className="mb-3">
              <label className="font-bold block mb-1">Member Since</label>
              <p>{user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}</p>
            </div>
            <div className="mb-3">
              <label className="font-bold block mb-1">Total Translations</label>
              <p>{user?.total_translations || 0}</p>
            </div>
            <div>
              <label className="font-bold block mb-1">Average Confidence</label>
              <p>{user?.avg_confidence ? `${Math.round(user.avg_confidence * 100)}%` : 'N/A'}</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Profile