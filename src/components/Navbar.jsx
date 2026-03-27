import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Menubar } from 'primereact/menubar'
import { Button } from 'primereact/button'
import { Avatar } from 'primereact/avatar'
import { Badge } from 'primereact/badge'

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const items = [
    {
      label: 'Dashboard',
      icon: 'pi pi-home',
      command: () => navigate('/dashboard'),
    },
    {
      label: 'Transcriber',
      icon: 'pi pi-video',
      command: () => navigate('/transcriber'),
    },
    {
      label: 'Transcripts',
      icon: 'pi pi-file',
      command: () => navigate('/transcripts'),
    },
  ]

  if (user?.role === 'admin') {
    items.push({
      label: 'Admin',
      icon: 'pi pi-cog',
      command: () => navigate('/admin'),
    })
  }

  const start = (
    <Link to="/dashboard" className="flex align-items-center no-underline">
      <i className="pi pi-language text-3xl mr-2" style={{ color: '#6366f1' }}></i>
      <span className="font-bold text-xl">SignaTranslate</span>
    </Link>
  )

  const end = isAuthenticated ? (
    <div className="flex align-items-center gap-3">
      <div className="flex align-items-center gap-2">
        <Avatar 
          icon="pi pi-user" 
          shape="circle" 
          className="bg-primary cursor-pointer"
          onClick={() => navigate('/profile')}
        />
        <span className="font-medium">{user?.username}</span>
      </div>
      <Button 
        icon="pi pi-sign-out" 
        label="Logout" 
        className="p-button-outlined p-button-sm"
        onClick={handleLogout}
      />
    </div>
  ) : (
    <div className="flex gap-2">
      <Button 
        label="Login" 
        icon="pi pi-sign-in" 
        className="p-button-outlined p-button-sm"
        onClick={() => navigate('/login')}
      />
      <Button 
        label="Register" 
        icon="pi pi-user-plus" 
        className="p-button-sm"
        onClick={() => navigate('/register')}
      />
    </div>
  )

  return (
    <Menubar 
      model={isAuthenticated ? items : []} 
      start={start} 
      end={end}
      className="border-none shadow-2"
      style={{ borderRadius: 0 }}
    />
  )
}

export default Navbar