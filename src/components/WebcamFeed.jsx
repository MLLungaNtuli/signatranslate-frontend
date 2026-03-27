import React, { useRef, useCallback, useState } from 'react'
import Webcam from 'react-webcam'
import { Button } from 'primereact/button'
import { ProgressSpinner } from 'primereact/progressspinner'
import { Toast } from 'primereact/toast'
import API from '../services/api'

const WebcamFeed = ({ onTranslation }) => {
  const webcamRef = useRef(null)
  const toast = useRef(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const capture = useCallback(async () => {
    if (isProcessing) return

    const imageSrc = webcamRef.current.getScreenshot()
    if (!imageSrc) {
      toast.current.show({
        severity: 'error',
        summary: 'Error',
        detail: 'Failed to capture image',
        life: 3000,
      })
      return
    }

    setIsProcessing(true)

    try {
      const response = await API.post('/translate', {
        image: imageSrc,
      })

      if (response.data.translated_text) {
        onTranslation?.(response.data)
        toast.current.show({
          severity: 'success',
          summary: 'Translation',
          detail: `Translated: ${response.data.translated_text}`,
          life: 3000,
        })
      }
    } catch (error) {
      toast.current.show({
        severity: 'error',
        summary: 'Error',
        detail: error.response?.data?.message || 'Translation failed',
        life: 3000,
      })
    } finally {
      setIsProcessing(false)
    }
  }, [webcamRef, isProcessing, onTranslation])

  return (
    <div className="flex flex-column align-items-center gap-3">
      <Toast ref={toast} />
      <div className="relative">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          width={640}
          height={480}
          className="border-round-lg shadow-3"
          videoConstraints={{
            width: 640,
            height: 480,
            facingMode: 'user',
          }}
        />
        {isProcessing && (
          <div className="absolute top-0 left-0 w-full h-full flex align-items-center justify-content-center bg-black-alpha-50 border-round-lg">
            <ProgressSpinner />
          </div>
        )}
      </div>
      <Button
        label={isProcessing ? 'Processing...' : 'Capture Sign'}
        icon="pi pi-camera"
        className="p-button-lg p-button-rounded"
        onClick={capture}
        disabled={isProcessing}
      />
    </div>
  )
}

export default WebcamFeed