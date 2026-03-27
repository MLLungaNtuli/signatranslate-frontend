import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './providers/AuthProvider'
import { useAuth } from './hooks/useAuth'
import DashboardLayout from './components/DashboardLayout'
import LoadingSpinner from './components/LoadingSpinner'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Transcriber from './pages/Transcriber'
import Transcripts from './pages/Transcripts'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'

const PrivateRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, user, loading } = useAuth()
  
  if (loading) return <LoadingSpinner />
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />
  }
  
  if (adminOnly && user?.role !== 'admin') {
    return <Navigate to="/dashboard" />
  }
  
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />
        <Route path="/transcriber" element={
          <PrivateRoute>
            <Transcriber />
          </PrivateRoute>
        } />
        <Route path="/transcripts" element={
          <PrivateRoute>
            <Transcripts />
          </PrivateRoute>
        } />
        <Route path="/profile" element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        } />
        <Route path="/admin" element={
          <PrivateRoute adminOnly>
            <AdminDashboard />
          </PrivateRoute>
        } />
      </Route>
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}

export default App