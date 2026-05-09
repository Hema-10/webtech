import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import UploadSection from './components/UploadSection'
import ResumeList from './components/ResumeList'
import ResumeDetail from './components/ResumeDetail'

function App() {
  const [resumes, setResumes] = useState([])
  const [selectedResume, setSelectedResume] = useState(null)
  const [loading, setLoading] = useState(false)

  const API_BASE = 'http://localhost:5000/api/v1'

  useEffect(() => {
    fetchResumes()
  }, [])

  const fetchResumes = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_BASE}/resumes`)
      setResumes(response.data)
    } catch (error) {
      console.error('Error fetching resumes:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpload = async (file) => {
    try {
      const formData = new FormData()
      formData.append('resume', file)
      
      await axios.post(`${API_BASE}/resumes/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      
      fetchResumes()
    } catch (error) {
      console.error('Error uploading resume:', error)
      alert('Error uploading resume')
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE}/resumes/${id}`)
      fetchResumes()
      setSelectedResume(null)
    } catch (error) {
      console.error('Error deleting resume:', error)
      alert('Error deleting resume')
    }
  }

  const handleSelectResume = async (id) => {
    try {
      const response = await axios.get(`${API_BASE}/resumes/${id}`)
      setSelectedResume(response.data)
    } catch (error) {
      console.error('Error fetching resume details:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4">
          <h1 className="text-3xl font-bold text-gray-900">AI Resume Analyzer</h1>
          <p className="text-gray-600 mt-2">Upload and analyze your resume with AI-powered insights</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-8 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <UploadSection onUpload={handleUpload} loading={loading} />
            <ResumeList 
              resumes={resumes} 
              selectedId={selectedResume?._id}
              onSelect={handleSelectResume}
              onDelete={handleDelete}
            />
          </div>
          
          <div className="lg:col-span-2">
            {selectedResume ? (
              <ResumeDetail resume={selectedResume} />
            ) : (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-500">Select a resume to view analysis results</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
