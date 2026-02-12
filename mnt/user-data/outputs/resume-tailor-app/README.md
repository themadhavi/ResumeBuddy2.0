# 🎯 ResumeTailor - AI-Powered Resume Optimization Platform

A full-stack web application that uses Claude AI to intelligently tailor resumes to match specific job descriptions, maximizing your chances of passing ATS systems and landing interviews.

![Tech Stack](https://img.shields.io/badge/React-18.2-blue)
![Node.js](https://img.shields.io/badge/Node.js-14+-green)
![Express](https://img.shields.io/badge/Express-4.18-lightgrey)
![Claude AI](https://img.shields.io/badge/Claude-4.5%20Sonnet-purple)

## ✨ Features

### 🎯 Resume Tailoring
- **AI-Powered Optimization**: Claude AI analyzes job descriptions and tailors resumes
- **Keyword Matching**: Automatically adds relevant keywords from job postings
- **ATS Optimization**: Ensures resume passes Applicant Tracking Systems
- **Truth Preservation**: Never fabricates experience - only enhances existing content
- **Section-by-Section Analysis**: Detailed breakdown of all changes made

### 📊 Resume Analysis
- **Comprehensive Scoring**: Overall quality and ATS compatibility scores
- **Strengths & Weaknesses**: Detailed feedback on what's working and what's not
- **Actionable Recommendations**: Specific suggestions for improvement
- **Formatting Check**: Identifies formatting issues that could hurt ATS parsing

### 💼 File Support
- Upload PDF, DOCX, or TXT files
- Drag-and-drop interface
- Text paste option
- Export tailored resumes as downloadable files

## 🏗️ Architecture

```
resume-tailor-app/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── pages/          # Page components
│       ├── styles/         # CSS and styling
│       └── utils/          # Utility functions
│
└── server/                 # Express backend
    ├── server.js           # Main server file
    ├── package.json        # Server dependencies
    └── .env.example        # Environment variables template
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn**
- **Anthropic API Key** - [Get one here](https://console.anthropic.com/)

### Installation

1. **Clone or download the project**
   ```bash
   cd resume-tailor-app
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Configure environment variables**
   ```bash
   cd ../server
   cp .env.example .env
   ```
   
   Edit `.env` and add your Anthropic API key:
   ```env
   ANTHROPIC_API_KEY=your_actual_api_key_here
   PORT=5000
   CLIENT_URL=http://localhost:3000
   ```

### Running the Application

You need to run both the backend and frontend servers:

#### Terminal 1 - Backend Server
```bash
cd server
npm start
```
Server will run on `http://localhost:5000`

#### Terminal 2 - Frontend React App
```bash
cd client
npm start
```
App will open automatically at `http://localhost:3000`

## 📖 Usage Guide

### Tailoring a Resume

1. **Navigate to "Tailor Resume"** from the main menu
2. **Upload your resume**:
   - Drag and drop a PDF/DOCX/TXT file, or
   - Paste your resume text directly
3. **Paste the job description** you're applying for
4. **Click "Tailor My Resume"**
5. **Review the results**:
   - View your tailored resume
   - Check the match score
   - See which keywords were added
   - Review changes made to each section
6. **Download or copy** your tailored resume

### Analyzing a Resume

1. **Navigate to "Analyze Resume"**
2. **Upload your resume** (same as above)
3. **Click "Analyze Resume"**
4. **Review feedback**:
   - Overall quality score
   - ATS compatibility score
   - Strengths and weaknesses
   - Specific recommendations
   - Formatting issues

## 🛠️ API Endpoints

### Backend API (Port 5000)

#### `GET /api/health`
Health check endpoint
```json
{
  "status": "ok",
  "timestamp": "2025-02-11T10:00:00.000Z",
  "apiKeyConfigured": true
}
```

#### `POST /api/upload-resume`
Upload and extract text from resume files
- **Body**: FormData with `resume` file
- **Accepts**: PDF, DOCX, TXT (max 5MB)
- **Returns**: Extracted text content

#### `POST /api/tailor-resume`
Tailor resume to match job description
```json
{
  "resume": "Your resume text...",
  "jobDescription": "Job description text..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "tailored_resume": "Complete tailored resume...",
    "summary": "Tailoring strategy used...",
    "changes": [...],
    "keywords_added": [...],
    "match_score": "85%",
    "ats_tips": [...]
  }
}
```

#### `POST /api/analyze-resume`
Analyze resume quality and ATS compatibility
```json
{
  "resume": "Your resume text..."
}
```

## 🔒 Security Features

- **Rate Limiting**: 20 requests per 15 minutes per IP
- **File Size Limits**: Maximum 5MB upload size
- **File Type Validation**: Only allows PDF, DOCX, and TXT
- **CORS Protection**: Configured for specific origin
- **API Key Protection**: Environment variable storage
- **Input Validation**: Sanitized inputs on all endpoints

## 🎨 Technology Stack

### Frontend
- **React 18.2** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling (via CDN)
- **Lucide React** - Icons
- **React Dropzone** - File upload
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Anthropic SDK** - Claude AI integration
- **Multer** - File upload handling
- **Mammoth** - DOCX text extraction
- **PDF Parse** - PDF text extraction
- **Express Rate Limit** - API rate limiting
- **CORS** - Cross-origin resource sharing

## 📝 Environment Variables

### Server (.env)
```env
# Required
ANTHROPIC_API_KEY=your_api_key_here

# Optional (with defaults)
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=20
```

## 🚢 Deployment

### Backend Deployment (Heroku, Railway, etc.)

1. Set environment variables:
   ```bash
   ANTHROPIC_API_KEY=your_key
   NODE_ENV=production
   CLIENT_URL=https://your-frontend-url.com
   ```

2. Deploy server folder

### Frontend Deployment (Vercel, Netlify, etc.)

1. Build the React app:
   ```bash
   cd client
   npm run build
   ```

2. Configure API URL in `package.json` proxy or create `.env`:
   ```env
   REACT_APP_API_URL=https://your-backend-url.com
   ```

3. Deploy the build folder

## 🧪 Testing

```bash
# Run backend tests
cd server
npm test

# Run frontend tests
cd client
npm test
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this for personal or commercial projects.

## 🙏 Acknowledgments

- Powered by [Anthropic's Claude AI](https://www.anthropic.com/)
- Icons by [Lucide](https://lucide.dev/)
- Built with [React](https://react.dev/) and [Express](https://expressjs.com/)

## 📧 Support

For issues or questions:
- Open an issue on GitHub
- Check Anthropic's [documentation](https://docs.anthropic.com/)

## 🎯 Roadmap

- [ ] Cover letter generation
- [ ] LinkedIn profile optimization
- [ ] Multiple resume versions management
- [ ] Job search tracking integration
- [ ] Interview preparation tips
- [ ] Resume templates gallery
- [ ] PDF export with formatting
- [ ] Email integration for direct sending

---

**Built with ❤️ using Claude AI**
