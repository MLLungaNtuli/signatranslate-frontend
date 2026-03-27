import React, { useState, useRef } from 'react'
import WebcamFeed from '../components/WebcamFeed'
import TranscriptBox from '../components/TranscriptBox'
import { Card } from 'primereact/card'
import { Button } from 'primereact/button'
import { Toast } from 'primereact/toast'
import API from '../services/api'

const Transcriber = () => {
  const [currentTranscript, setCurrentTranscript] = useState(null)
  const [savedTranscripts, setSavedTranscripts] = useState([])
  const toast = useRef(null)

  const handleTranslation = async (translation) => {
    setCurrentTranscript(translation)
    
    // Auto-save transcript
    try {
      const response = await API.post('/transcripts', {
        sign_text: translation.detected_gesture || '',
        translated_text: translation.translated_text,
        confidence: translation.confidence,
      })
      
      setSavedTranscripts(prev => [{
        id: response.data.id,
        ...translation,
        created_at: new Date().toISOString(),
      }, ...prev])
      
      toast.current.show({
        severity: 'success',
        summary: 'Saved',
        detail: 'Translation saved to history',
        life: 2000,
      })
    } catch (error) {
      console.error('Failed to save transcript:', error)
    }
  }

  const handleClear = () => {
    setCurrentTranscript(null)
  }

  return (
    <div className="p-4">
      <Toast ref={toast} />
      <h1 className="text-2xl font-bold mb-4">Sign Language Transcriber</h1>
      
      <div className="grid">
        <div className="col-12 lg:col-6">
          <Card title="Webcam Feed" className="h-full">
            <WebcamFeed onTranslation={handleTranslation} />
          </Card>
        </div>
        
        <div className="col-12 lg:col-6">
          <Card 
            title="Current Translation" 
            className="h-full"
            footer={
              currentTranscript && (
                <div className="flex justify-content-end">
                  <Button 
                    label="Clear" 
                    icon="pi pi-trash" 
                    className="p-button-text p-button-danger"
                    onClick={handleClear}
                  />
                </div>
              )
            }
          >
            {currentTranscript ? (
              <div>
                <div className="mb-3">
                  <p className="text-sm text-gray-600">Translated Text:</p>
                  <p className="text-xl font-medium">{currentTranscript.translated_text}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Confidence:</p>
                  <div className="progress-bar mt-1">
                    <div 
                      className="progress-fill bg-primary"
                      style={{ width: `${currentTranscript.confidence * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-right text-sm mt-1">
                    {Math.round(currentTranscript.confidence * 100)}%
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-5">
                <i className="pi pi-camera text-5xl text-gray-400 mb-3"></i>
                <p className="text-gray-500">
                  Capture a sign language gesture to see translation
                </p>
              </div>
            )}
          </Card>
        </div>
      </div>
      
      {savedTranscripts.length > 0 && (
        <div className="mt-4">
          <h2 className="text-xl font-bold mb-3">Recent Translations</h2>
          {savedTranscripts.map(transcript => (
            <TranscriptBox
              key={transcript.id}
              transcript={transcript}
              onDelete={(id) => {
                setSavedTranscripts(prev => prev.filter(t => t.id !== id))
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Transcriber