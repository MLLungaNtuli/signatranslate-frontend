import React from 'react'
import { ProgressSpinner } from 'primereact/progressspinner'

const LoadingSpinner = () => {
  return (
    <div className="flex justify-content-center align-items-center min-h-screen">
      <ProgressSpinner />
    </div>
  )
}

export default LoadingSpinner