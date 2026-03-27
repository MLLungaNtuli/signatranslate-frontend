import React, { useState, useEffect, useRef } from 'react'
import { Card } from 'primereact/card'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { Tag } from 'primereact/tag'
import { Chart } from 'primereact/chart'
import { Toast } from 'primereact/toast'
import API from '../services/api'

const AdminDashboard = () => {
  const [users, setUsers] = useState([])
  const [analytics, setAnalytics] = useState({})
  const [loading, setLoading] = useState(true)
  const toast = useRef(null)

  useEffect(() => {
    fetchAdminData()
  }, [])

const fetchAdminData = async () => {
  try {
    const [usersRes, analyticsRes] = await Promise.all([
      API.get('/admin/users'),
      API.get('/admin/analytics'),
    ])
    setUsers(usersRes.data.users)
    setAnalytics(analyticsRes.data)
  } catch (err) { // Changed from 'error' to 'err'
    console.error('Failed to load admin data:', err)
    toast.current.show({
      severity: 'error',
      summary: 'Error',
      detail: err.response?.data?.message || 'Failed to load admin data',
      life: 3000,
    })
  } finally {
    setLoading(false)
  }
}

const handleDeleteUser = async (userId) => {
  if (window.confirm('Are you sure you want to delete this user?')) {
    try {
      await API.delete(`/admin/users/${userId}`)
      setUsers(prev => prev.filter(u => u.id !== userId))
      toast.current.show({
        severity: 'success',
        summary: 'Deleted',
        detail: 'User deleted successfully',
        life: 3000,
      })
    } catch (err) { // Changed from 'error' to 'err'
      console.error('Failed to delete user:', err)
      toast.current.show({
        severity: 'error',
        summary: 'Error',
        detail: err.response?.data?.message || 'Failed to delete user',
        life: 3000,
      })
    }
  }
}

  const statusTemplate = (rowData) => {
    return (
      <Tag 
        value={rowData.is_active ? 'Active' : 'Inactive'} 
        severity={rowData.is_active ? 'success' : 'danger'} 
      />
    )
  }

  const actionTemplate = (rowData) => {
    return (
      <Button
        icon="pi pi-trash"
        className="p-button-text p-button-danger p-button-rounded"
        onClick={() => handleDeleteUser(rowData.id)}
      />
    )
  }

  const chartData = {
    labels: analytics.daily_stats?.map(item => item.date) || [],
    datasets: [
      {
        label: 'Translations',
        data: analytics.daily_stats?.map(item => item.count) || [],
        fill: false,
        borderColor: '#6366f1',
      },
      {
        label: 'Active Users',
        data: analytics.daily_stats?.map(item => item.active_users) || [],
        fill: false,
        borderColor: '#10b981',
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  }

  return (
    <div className="p-4">
      <Toast ref={toast} />
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      
      <div className="grid mb-4">
        <div className="col-12 md:col-3">
          <Card className="text-center">
            <i className="pi pi-users text-3xl text-primary mb-2"></i>
            <h3 className="text-2xl font-bold">{analytics.total_users}</h3>
            <p className="text-gray-600">Total Users</p>
          </Card>
        </div>
        
        <div className="col-12 md:col-3">
          <Card className="text-center">
            <i className="pi pi-file text-3xl text-primary mb-2"></i>
            <h3 className="text-2xl font-bold">{analytics.total_translations}</h3>
            <p className="text-gray-600">Total Translations</p>
          </Card>
        </div>
        
        <div className="col-12 md:col-3">
          <Card className="text-center">
            <i className="pi pi-chart-line text-3xl text-primary mb-2"></i>
            <h3 className="text-2xl font-bold">{Math.round(analytics.avg_confidence * 100)}%</h3>
            <p className="text-gray-600">Avg Confidence</p>
          </Card>
        </div>
        
        <div className="col-12 md:col-3">
          <Card className="text-center">
            <i className="pi pi-calendar text-3xl text-primary mb-2"></i>
            <h3 className="text-2xl font-bold">{analytics.active_today}</h3>
            <p className="text-gray-600">Active Today</p>
          </Card>
        </div>
      </div>
      
      <div className="grid mb-4">
        <div className="col-12">
          <Card title="Activity Overview">
            <div style={{ height: '400px' }}>
              <Chart type="line" data={chartData} options={chartOptions} />
            </div>
          </Card>
        </div>
      </div>
      
      <Card title="User Management">
        <DataTable
          value={users}
          loading={loading}
          paginator
          rows={10}
          className="p-datatable-sm"
        >
          <Column field="username" header="Username" sortable />
          <Column field="email" header="Email" sortable />
          <Column field="total_translations" header="Translations" sortable />
          <Column field="is_active" header="Status" body={statusTemplate} sortable />
          <Column field="created_at" header="Joined" sortable />
          <Column header="Actions" body={actionTemplate} style={{ width: '80px' }} />
        </DataTable>
      </Card>
    </div>
  )
}

export default AdminDashboard