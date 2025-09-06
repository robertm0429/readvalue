# ReadValue - Turn Reports into Value Insights

A web application that helps you extract valuable insights from PDF reports and automatically generate Medium-ready blog posts using AI.

## Features

- 📄 **PDF Upload & Viewing** - Upload and view PDF reports directly in the browser
- 📸 **Screenshot Capture** - Take screenshots of important sections while reading
- 💭 **Notes & Comments** - Add notes and comments to screenshots for context
- 🔗 **Source URL Tracking** - Keep track of the original article source
- ✨ **AI Blog Generation** - Automatically generate professional blog posts from your notes
- 📝 **Medium-Ready Export** - Copy formatted content ready for Medium publishing

## Getting Started

### Prerequisites

- Node.js 18+ installed
- OpenAI API key for blog generation

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/readvalue.git
cd readvalue
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Add your OpenAI API key to `.env.local`:
```
OPENAI_API_KEY=your_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Flow

1. **Dashboard** - Start at the main dashboard where you can see all your reports
2. **Add Report** - Click "Add Report" to upload a PDF file
3. **Edit Report** - Click on a report to:
   - View the PDF
   - Take screenshots of important sections
   - Add comments to each screenshot
   - Write your overall notes and insights
   - Add the source article URL
4. **Generate Blog** - Click "Generate Blog" to create an AI-powered blog post
5. **Export** - Copy the formatted blog post and paste directly into Medium

## Tech Stack

- **Next.js 15** - React framework with App Router
- **Tailwind CSS** - Styling
- **PDF.js** - PDF viewing
- **html2canvas** - Screenshot capture
- **OpenAI GPT-4** - Blog generation
- **Local Storage** - Data persistence

## Project Structure

```
readvalue/
├── app/
│   ├── api/
│   │   └── generate-blog/    # AI blog generation endpoint
│   ├── blog/[id]/            # Blog post preview page
│   ├── report/[id]/          # Report editor page
│   ├── globals.css           # Global styles
│   ├── layout.js             # Root layout
│   └── page.js               # Dashboard
├── public/                   # Static assets
├── .env.local.example        # Environment variables template
└── package.json              # Dependencies
```

## Features in Detail

### PDF Management
- Upload PDF reports for analysis
- Built-in PDF viewer with zoom and navigation
- Persistent storage of report metadata

### Screenshot & Annotation
- Capture screenshots of specific PDF sections
- Add contextual comments to each screenshot
- Organize visual evidence for your blog post

### AI-Powered Blog Generation
- Uses GPT-4 to create professional blog posts
- Incorporates your notes, screenshots, and insights
- Generates Medium-optimized formatting
- Includes proper citations and source references

### Export Options
- One-click copy to clipboard
- Markdown formatting preserved for Medium
- Direct source URL linking

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own purposes.