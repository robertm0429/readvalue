'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Copy, CheckCircle, ExternalLink } from 'lucide-react'

export default function BlogPost() {
  const params = useParams()
  const router = useRouter()
  const [report, setReport] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const reports = JSON.parse(localStorage.getItem('reports') || '[]')
    const currentReport = reports.find(r => r.id === params.id)
    setReport(currentReport)
  }, [params.id])

  const copyToClipboard = async () => {
    if (report?.blogPost) {
      try {
        await navigator.clipboard.writeText(report.blogPost)
        setCopied(true)
        setTimeout(() => setCopied(false), 3000)
      } catch (err) {
        console.error('Failed to copy:', err)
      }
    }
  }

  const formatBlogPost = (content) => {
    const lines = content.split('\n')
    const formatted = []
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      
      if (line.startsWith('# ')) {
        formatted.push(
          <h1 key={i} className="text-3xl font-bold text-gray-900 mb-4 mt-8">
            {line.substring(2)}
          </h1>
        )
      } else if (line.startsWith('## ')) {
        formatted.push(
          <h2 key={i} className="text-2xl font-bold text-gray-900 mb-3 mt-6">
            {line.substring(3)}
          </h2>
        )
      } else if (line.startsWith('### ')) {
        formatted.push(
          <h3 key={i} className="text-xl font-bold text-gray-900 mb-2 mt-4">
            {line.substring(4)}
          </h3>
        )
      } else if (line.startsWith('> ')) {
        formatted.push(
          <blockquote key={i} className="border-l-4 border-blue-500 pl-4 italic text-gray-700 my-4">
            {line.substring(2)}
          </blockquote>
        )
      } else if (line.startsWith('- ') || line.startsWith('* ')) {
        formatted.push(
          <li key={i} className="ml-6 text-gray-700">
            {line.substring(2)}
          </li>
        )
      } else if (line.trim() === '') {
        formatted.push(<br key={i} />)
      } else {
        formatted.push(
          <p key={i} className="text-gray-700 mb-4 leading-relaxed">
            {line}
          </p>
        )
      }
    }
    
    return formatted
  }

  if (!report || !report.blogPost) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">No blog post found</p>
          <button
            onClick={() => router.push('/')}
            className="text-blue-600 hover:text-blue-700"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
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
                <h1 className="text-xl font-bold text-gray-900">Blog Post Preview</h1>
              </div>
              <div className="flex items-center gap-3">
                {report.sourceUrl && (
                  <a
                    href={report.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Source
                  </a>
                )}
                <button
                  onClick={copyToClipboard}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy for Medium
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="px-8 py-6">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-yellow-800">
                <strong>Ready to publish:</strong> Click "Copy for Medium" above, then paste directly into Medium's editor. 
                The formatting will be preserved.
              </p>
            </div>

            <article className="prose prose-lg max-w-none">
              {formatBlogPost(report.blogPost)}
            </article>

            {report.sourceUrl && (
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  Original source: {' '}
                  <a
                    href={report.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 underline"
                  >
                    {report.sourceUrl}
                  </a>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}