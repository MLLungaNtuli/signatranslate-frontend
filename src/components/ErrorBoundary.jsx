import React from 'react'
import { Card } from 'primereact/card'
import { Button } from 'primereact/button'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex justify-content-center align-items-center min-h-screen p-4">
          <Card className="text-center">
            <i className="pi pi-exclamation-triangle text-4xl text-red-500 mb-3"></i>
            <h2 className="text-xl font-bold mb-2">Something went wrong</h2>
            <p className="text-gray-600 mb-4">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <Button
              label="Go to Dashboard"
              icon="pi pi-home"
              onClick={() => window.location.href = '/dashboard'}
            />
          </Card>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary