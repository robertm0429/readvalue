'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Camera, Save, Link, Sparkles, X, Download } from 'lucide-react'
import html2canvas from 'html2canvas'

export default function ReportEditor() {
  const params = useParams()
  const router = useRouter()
  const pdfContainerRef = useRef(null)
  
  const [report, setReport] = useState(null)
  const [pdfUrl, setPdfUrl] = useState('')
  const [screenshots, setScreenshots] = useState([])
  const [notes, setNotes] = useState('')
  const [sourceUrl, setSourceUrl] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [showPdfViewer, setShowPdfViewer] = useState(false)

  useEffect(() => {
    const reports = JSON.parse(localStorage.getItem('reports') || '[]')
    const currentReport = reports.find(r => r.id === params.id)
    
    if (currentReport) {
      setReport(currentReport)
      setNotes(currentReport.notes || '')
      setSourceUrl(currentReport.sourceUrl || '')
      setScreenshots(currentReport.screenshots || [])
    }
  }, [params.id])

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file && file.type === 'application/pdf') {
      const url = URL.createObjectURL(file)
      setPdfUrl(url)
      setShowPdfViewer(true)
    }
  }

  const captureScreenshot = async () => {
    if (pdfContainerRef.current) {
      try {
        const canvas = await html2canvas(pdfContainerRef.current, {
          scale: 2,
          useCORS: true,
          logging: false
        })
        
        const screenshot = {
          id: Date.now().toString(),
          dataUrl: canvas.toDataURL('image/png'),
          timestamp: new Date().toISOString(),
          comment: ''
        }
        
        setScreenshots([...screenshots, screenshot])
      } catch (error) {
        console.error('Screenshot failed:', error)
      }
    }
  }

  const updateScreenshotComment = (id, comment) => {
    setScreenshots(screenshots.map(s => 
      s.id === id ? { ...s, comment } : s
    ))
  }

  const deleteScreenshot = (id) => {
    setScreenshots(screenshots.filter(s => s.id !== id))
  }

  const saveReport = () => {
    const reports = JSON.parse(localStorage.getItem('reports') || '[]')
    const updatedReports = reports.map(r => 
      r.id === params.id 
        ? { ...r, notes, sourceUrl, screenshots }
        : r
    )
    localStorage.setItem('reports', JSON.stringify(updatedReports))
    alert('Report saved successfully!')
  }

  const generateBlogPost = async () => {
    setIsGenerating(true)
    try {
      const response = await fetch('/api/generate-blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reportName: report?.name,
          notes,
          sourceUrl,
          screenshots: screenshots.map(s => ({
            comment: s.comment,
            timestamp: s.timestamp
          }))
        })
      })
      
      const data = await response.json()
      
      if (data.blogPost) {
        const reports = JSON.parse(localStorage.getItem('reports') || '[]')
        const updatedReports = reports.map(r => 
          r.id === params.id 
            ? { ...r, notes, sourceUrl, screenshots, blogPost: data.blogPost }
            : r
        )
        localStorage.setItem('reports', JSON.stringify(updatedReports))
        
        router.push(`/blog/${params.id}`)
      }
    } catch (error) {
      console.error('Generation failed:', error)
      alert('Failed to generate blog post. Please check your API key.')
    } finally {
      setIsGenerating(false)
    }
  }

  if (!report) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => router.push('/')}
                  className="text-gray-600 hover:text-gray-900"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h1 className="text-xl font-bold text-gray-900">{report.name}</h1>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={saveReport}
                  className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </button>
                <button
                  onClick={generateBlogPost}
                  disabled={isGenerating || !notes}
                  className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  {isGenerating ? 'Generating...' : 'Generate Blog'}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  PDF Document
                </label>
                {!pdfUrl ? (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="pdf-upload"
                    />
                    <label
                      htmlFor="pdf-upload"
                      className="cursor-pointer inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                      Upload PDF
                    </label>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => setShowPdfViewer(!showPdfViewer)}
                        className="text-blue-600 hover:text-blue-700 text-sm"
                      >
                        {showPdfViewer ? 'Hide' : 'Show'} PDF Viewer
                      </button>
                      <button
                        onClick={captureScreenshot}
                        className="inline-flex items-center px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
                      >
                        <Camera className="w-4 h-4 mr-1" />
                        Screenshot
                      </button>
                    </div>
                    {showPdfViewer && (
                      <div ref={pdfContainerRef} className="border border-gray-200 rounded-lg overflow-hidden">
                        <iframe
                          src={pdfUrl}
                          className="w-full h-[600px]"
                          title="PDF Viewer"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Link className="w-4 h-4 inline mr-1" />
                  Source Article URL
                </label>
                <input
                  type="url"
                  value={sourceUrl}
                  onChange={(e) => setSourceUrl(e.target.value)}
                  placeholder="https://example.com/article"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Notes & Insights
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add your thoughts, key takeaways, and insights from the report..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg h-48 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Screenshots & Comments</h3>
              
              {screenshots.length === 0 ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Camera className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500">No screenshots yet</p>
                  <p className="text-gray-400 text-sm mt-1">
                    Open the PDF and click the Screenshot button to capture sections
                  </p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[600px] overflow-y-auto">
                  {screenshots.map((screenshot) => (
                    <div key={screenshot.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="relative mb-3">
                        <img
                          src={screenshot.dataUrl}
                          alt="Screenshot"
                          className="w-full rounded border border-gray-200"
                        />
                        <button
                          onClick={() => deleteScreenshot(screenshot.id)}
                          className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <textarea
                        value={screenshot.comment}
                        onChange={(e) => updateScreenshotComment(screenshot.id, e.target.value)}
                        placeholder="Add comment about this screenshot..."
                        className="w-full px-3 py-2 border border-gray-300 rounded text-sm h-20 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}