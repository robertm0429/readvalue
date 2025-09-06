'use client'

import { useState, useEffect } from 'react'
import { FileText, Plus, Trash2, Edit3, Eye } from 'lucide-react'

export default function Dashboard() {
  const [reports, setReports] = useState([])
  const [showUpload, setShowUpload] = useState(false)

  useEffect(() => {
    const savedReports = localStorage.getItem('reports')
    if (savedReports) {
      setReports(JSON.parse(savedReports))
    }
  }, [])

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file && file.type === 'application/pdf') {
      const newReport = {
        id: Date.now().toString(),
        name: file.name,
        uploadDate: new Date().toISOString(),
        file: file,
        screenshots: [],
        notes: '',
        sourceUrl: '',
        blogPost: null
      }
      
      const updatedReports = [...reports, newReport]
      setReports(updatedReports)
      localStorage.setItem('reports', JSON.stringify(updatedReports.map(r => ({...r, file: null}))))
      setShowUpload(false)
      
      window.location.href = `/report/${newReport.id}`
    }
  }

  const deleteReport = (id) => {
    const updatedReports = reports.filter(r => r.id !== id)
    setReports(updatedReports)
    localStorage.setItem('reports', JSON.stringify(updatedReports))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900">Report Dashboard</h1>
              <button
                onClick={() => setShowUpload(true)}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add Report
              </button>
            </div>
          </div>

          {showUpload && (
            <div className="px-6 py-4 bg-blue-50 border-b border-blue-200">
              <label className="block">
                <span className="text-sm font-medium text-gray-700 mb-2 block">Upload PDF Report</span>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  className="block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-blue-600 file:text-white
                    hover:file:bg-blue-700
                    cursor-pointer"
                />
              </label>
            </div>
          )}

          <div className="p-6">
            {reports.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No reports yet</p>
                <p className="text-gray-400 text-sm mt-2">Upload a PDF to get started</p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {reports.map((report) => (
                  <div
                    key={report.id}
                    className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <FileText className="w-8 h-8 text-blue-600" />
                      <button
                        onClick={() => deleteReport(report.id)}
                        className="text-red-500 hover:text-red-700 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1 truncate">{report.name}</h3>
                    <p className="text-sm text-gray-500 mb-3">
                      {new Date(report.uploadDate).toLocaleDateString()}
                    </p>
                    <div className="flex gap-2">
                      <a
                        href={`/report/${report.id}`}
                        className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
                      >
                        <Edit3 className="w-4 h-4 mr-1" />
                        Edit
                      </a>
                      {report.blogPost && (
                        <a
                          href={`/blog/${report.id}`}
                          className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Blog
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}