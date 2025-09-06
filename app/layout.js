import './globals.css'

export const metadata = {
  title: 'ReadValue - Turn Reports into Insights',
  description: 'Extract valuable insights from PDFs and create blog posts',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        {children}
      </body>
    </html>
  )
}