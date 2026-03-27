import React, { useState, useEffect, useRef } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { Tag } from 'primereact/tag'
import { Dialog } from 'primereact/dialog'
import { Toast } from 'primereact/toast'
import API from '../services/api'

const Transcripts = () => {
  const [transcripts, setTranscripts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedTranscript, setSelectedTranscript] = useState(null)
  const [dialogVisible, setDialogVisible] = useState(false)
  const [globalFilter, setGlobalFilter] = useState('')
  const toast = useRef(null)

  useEffect(() => {
    fetchTranscripts()
  }, [])

const fetchTranscripts = async () => {
  try {
    const response = await API.get('/transcripts')
    setTranscripts(response.data.transcripts)
  } catch (err) { // Changed from 'error' to 'err'
    console.error('Failed to load transcripts:', err)
    toast.current.show({
      severity: 'error',
      summary: 'Error',
      detail: err.response?.data?.message || 'Failed to load transcripts',
      life: 3000,
    })
  } finally {
    setLoading(false)
  }
}

const handleDelete = async (id) => {
  if (window.confirm('Are you sure you want to delete this transcript?')) {
    try {
      await API.delete(`/transcripts/${id}`)
      setTranscripts(prev => prev.filter(t => t.id !== id))
      toast.current.show({
        severity: 'success',
        summary: 'Deleted',
        detail: 'Transcript deleted successfully',
        life: 3000,
      })
    } catch (err) { // Changed from 'error' to 'err'
      console.error('Failed to delete transcript:', err)
      toast.current.show({
        severity: 'error',
        summary: 'Error',
        detail: err.response?.data?.message || 'Failed to delete transcript',
        life: 3000,
      })
    }
  }
}


  const viewTranscript = (transcript) => {
    setSelectedTranscript(transcript)
    setDialogVisible(true)
  }

  const confidenceTemplate = (rowData) => {
    const value = Math.round(rowData.confidence * 100)
    const severity = value >= 80 ? 'success' : value >= 60 ? 'warning' : 'danger'
    return <Tag value={`${value}%`} severity={severity} />
  }

  const dateTemplate = (rowData) => {
    return new Date(rowData.created_at).toLocaleString()
  }

  const actionTemplate = (rowData) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-eye"
          className="p-button-text p-button-rounded"
          onClick={() => viewTranscript(rowData)}
        />
        <Button
          icon="pi pi-trash"
          className="p-button-text p-button-danger p-button-rounded"
          onClick={() => handleDelete(rowData.id)}
        />
      </div>
    )
  }

  const header = (
    <div className="flex justify-content-between align-items-center">
      <h2 className="text-xl font-bold m-0">My Transcripts</h2>
      <span className="p-input-icon-left">
        <i className="pi pi-search" />
        <InputText
          type="search"
          onInput={(e) => setGlobalFilter(e.target.value)}
          placeholder="Search transcripts..."
        />
      </span>
    </div>
  )

  return (
    <div className="p-4">
      <Toast ref={toast} />
      <DataTable
        value={transcripts}
        loading={loading}
        header={header}
        globalFilter={globalFilter}
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25]}
        className="p-datatable-sm"
        emptyMessage="No transcripts found"
      >
        <Column field="translated_text" header="Text" sortable />
        <Column field="confidence" header="Confidence" body={confidenceTemplate} sortable />
        <Column field="created_at" header="Date" body={dateTemplate} sortable />
        <Column header="Actions" body={actionTemplate} style={{ width: '100px' }} />
      </DataTable>

      <Dialog
        header="Transcript Details"
        visible={dialogVisible}
        style={{ width: '50vw' }}
        onHide={() => setDialogVisible(false)}
      >
        {selectedTranscript && (
          <div>
            <div className="mb-3">
              <label className="font-bold">Translated Text:</label>
              <p>{selectedTranscript.translated_text}</p>
            </div>
            {selectedTranscript.sign_text && (
              <div className="mb-3">
                <label className="font-bold">Original Sign:</label>
                <p>{selectedTranscript.sign_text}</p>
              </div>
            )}
            <div className="mb-3">
              <label className="font-bold">Confidence:</label>
              <p>{Math.round(selectedTranscript.confidence * 100)}%</p>
            </div>
            <div>
              <label className="font-bold">Date:</label>
              <p>{new Date(selectedTranscript.created_at).toLocaleString()}</p>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  )
}

export default Transcripts