import React, { useState } from 'react'
import { Card } from 'primereact/card'
import { Button } from 'primereact/button'
import { InputTextarea } from 'primereact/inputtextarea'
import { Chip } from 'primereact/chip'
import { format } from 'date-fns'
import API from '../services/api'

const TranscriptBox = ({ transcript, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editedText, setEditedText] = useState(transcript.translated_text)

  const handleSave = async () => {
    try {
      await API.put(`/transcripts/${transcript.id}`, {
        translated_text: editedText,
      })
      setIsEditing(false)
      onUpdate?.({
        ...transcript,
        translated_text: editedText,
      })
    } catch (error) {
      console.error('Failed to update transcript:', error)
    }
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this transcript?')) {
      try {
        await API.delete(`/transcripts/${transcript.id}`)
        onDelete?.(transcript.id)
      } catch (error) {
        console.error('Failed to delete transcript:', error)
      }
    }
  }

  const footer = (
    <div className="flex justify-content-between align-items-center">
      <div>
        <Chip 
          label={`Confidence: ${Math.round(transcript.confidence * 100)}%`}
          className="mr-2"
          icon="pi pi-chart-line"
        />
        <Chip 
          label={format(new Date(transcript.created_at), 'MMM dd, yyyy HH:mm')}
          icon="pi pi-calendar"
        />
      </div>
      <div>
        {!isEditing && (
          <>
            <Button
              icon="pi pi-pencil"
              className="p-button-text p-button-rounded"
              onClick={() => setIsEditing(true)}
            />
            <Button
              icon="pi pi-trash"
              className="p-button-text p-button-danger p-button-rounded"
              onClick={handleDelete}
            />
          </>
        )}
      </div>
    </div>
  )

  return (
    <Card className="mb-3" footer={footer}>
      {isEditing ? (
        <div className="flex flex-column gap-2">
          <InputTextarea
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            rows={3}
            autoResize
          />
          <div className="flex justify-content-end gap-2">
            <Button
              label="Cancel"
              icon="pi pi-times"
              className="p-button-text"
              onClick={() => {
                setIsEditing(false)
                setEditedText(transcript.translated_text)
              }}
            />
            <Button
              label="Save"
              icon="pi pi-check"
              onClick={handleSave}
            />
          </div>
        </div>
      ) : (
        <div>
          <p className="text-lg font-medium mb-2">Translation:</p>
          <p className="text-2xl mb-2">{transcript.translated_text}</p>
          {transcript.sign_text && (
            <>
              <p className="text-sm text-gray-600 mt-2">Original sign:</p>
              <p className="text-md text-gray-700">{transcript.sign_text}</p>
            </>
          )}
        </div>
      )}
    </Card>
  )
}

export default TranscriptBox