import React, { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { Card } from 'primereact/card'
import { Chart } from 'primereact/chart'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Tag } from 'primereact/tag'
import { Skeleton } from 'primereact/skeleton'
import API from '../services/api'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalTranslations: 0,
    avgConfidence: 0,
    activeDays: 0,
  })
  const [recentTranslations, setRecentTranslations] = useState([])
  const [chartData, setChartData] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await API.get('/users/stats')
      setStats(response.data.stats)
      setRecentTranslations(response.data.recent_translations)

      setChartData({
        labels: response.data.daily_stats.map(item => item.date),
        datasets: [
          {
            label: 'Translations',
            data: response.data.daily_stats.map(item => item.count),
            fill: false,
            borderColor: '#6366f1',
            tension: 0.4,
          },
        ],
      })
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    } finally {
      setLoading(false)
    }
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

  const confidenceTemplate = (rowData) => {
    const value = Math.round(rowData.confidence * 100)
    const severity = value >= 80 ? 'success' : value >= 60 ? 'warning' : 'danger'
    return <Tag value={`${value}%`} severity={severity} />
  }

  if (loading) {
    return (
      <div>
        <Skeleton width="200px" height="2rem" className="mb-4" />
        <div className="grid">
          {[1, 2, 3].map(i => (
            <div key={i} className="col-12 md:col-4">
              <Card>
                <Skeleton width="100%" height="100px" />
              </Card>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Welcome back, {user?.username}!</h1>
      
      <div className="grid">
        <div className="col-12 md:col-4">
          <Card className="text-center">
            <i className="pi pi-file text-3xl text-primary mb-2"></i>
            <h3 className="text-2xl font-bold">{stats.totalTranslations}</h3>
            <p className="text-gray-600">Total Translations</p>
          </Card>
        </div>
        
        <div className="col-12 md:col-4">
          <Card className="text-center">
            <i className="pi pi-chart-line text-3xl text-primary mb-2"></i>
            <h3 className="text-2xl font-bold">{Math.round(stats.avgConfidence * 100)}%</h3>
            <p className="text-gray-600">Average Confidence</p>
          </Card>
        </div>
        
        <div className="col-12 md:col-4">
          <Card className="text-center">
            <i className="pi pi-calendar text-3xl text-primary mb-2"></i>
            <h3 className="text-2xl font-bold">{stats.activeDays}</h3>
            <p className="text-gray-600">Active Days</p>
          </Card>
        </div>
      </div>

      <div className="grid mt-4">
        <div className="col-12 lg:col-6">
          <Card title="Translation Activity" className="h-full">
            <div style={{ height: '300px' }}>
              <Chart type="line" data={chartData} options={chartOptions} />
            </div>
          </Card>
        </div>
        
        <div className="col-12 lg:col-6">
          <Card title="Recent Translations" className="h-full">
            <DataTable 
              value={recentTranslations} 
              rows={5} 
              showGridlines
              className="p-datatable-sm"
            >
              <Column field="translated_text" header="Text" />
              <Column field="confidence" header="Confidence" body={confidenceTemplate} />
              <Column field="created_at" header="Date" />
            </DataTable>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Dashboard