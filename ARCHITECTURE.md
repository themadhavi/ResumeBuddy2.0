# 🏗️ Architecture & Technical Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         User Browser                         │
│                    (http://localhost:3000)                   │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ HTTP Requests
                        ▼
┌─────────────────────────────────────────────────────────────┐
│                    React Frontend (Port 3000)                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │     Home     │  │    Tailor    │  │   Analyze    │      │
│  │     Page     │  │    Resume    │  │   Resume     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │         Components (Header, Footer, FileUpload)       │   │
│  └──────────────────────────────────────────────────────┘   │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ Axios POST/GET
                        ▼
┌─────────────────────────────────────────────────────────────┐
│               Express Backend (Port 5000)                    │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              API Endpoints                            │   │
│  │  • POST /api/upload-resume                           │   │
│  │  • POST /api/tailor-resume                           │   │
│  │  • POST /api/analyze-resume                          │   │
│  │  • GET  /api/health                                  │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │            Middleware                                 │   │
│  │  • CORS                                              │   │
│  │  • Rate Limiting (20 req/15min)                      │   │
│  │  • Multer (File Upload)                              │   │
│  │  • Body Parser                                       │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │         File Processing                               │   │
│  │  • PDF Parse (pdf-parse)                             │   │
│  │  • DOCX Extract (mammoth)                            │   │
│  │  • TXT Read (Buffer)                                 │   │
│  └──────────────────────────────────────────────────────┘   │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ Anthropic SDK
                        ▼
┌─────────────────────────────────────────────────────────────┐
│                   Anthropic Claude API                       │
│                  (claude-sonnet-4-20250514)                  │
│                                                               │
│  • Analyzes resumes and job descriptions                     │
│  • Generates tailored content                                │
│  • Provides optimization suggestions                         │
│  • Returns structured JSON responses                         │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### Resume Tailoring Flow
```
1. User uploads resume (PDF/DOCX/TXT)
   ↓
2. Frontend sends file to /api/upload-resume
   ↓
3. Backend extracts text using appropriate parser
   ↓
4. User pastes job description
   ↓
5. Frontend sends both to /api/tailor-resume
   ↓
6. Backend sends prompt to Claude API
   ↓
7. Claude analyzes and returns tailored resume
   ↓
8. Backend parses JSON response
   ↓
9. Frontend displays results with download options
```

### Resume Analysis Flow
```
1. User uploads resume
   ↓
2. Frontend sends to /api/analyze-resume
   ↓
3. Backend sends to Claude API for analysis
   ↓
4. Claude returns scoring and feedback
   ↓
5. Frontend displays analysis with visualizations
```

## Technology Stack Details

### Frontend
```
React 18.2
├── React Router DOM (Navigation)
├── Axios (HTTP Client)
├── React Dropzone (File Upload)
├── React Hot Toast (Notifications)
├── Lucide React (Icons)
└── Tailwind CSS (Styling via CDN)
```

### Backend
```
Node.js + Express
├── @anthropic-ai/sdk (Claude AI)
├── multer (File uploads)
├── mammoth (DOCX parsing)
├── pdf-parse (PDF extraction)
├── express-rate-limit (API protection)
├── cors (Cross-origin requests)
└── dotenv (Environment config)
```

## API Request/Response Examples

### POST /api/tailor-resume

**Request:**
```json
{
  "resume": "JOHN DOE\nSoftware Engineer...",
  "jobDescription": "We're looking for a Senior React Developer..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "tailored_resume": "JOHN DOE\nSenior React Developer...",
    "summary": "Emphasized React expertise and added relevant keywords",
    "changes": [
      {
        "section": "Professional Summary",
        "modification": "Rewritten to highlight React and frontend leadership",
        "impact": "Better alignment with senior role requirements"
      }
    ],
    "keywords_added": ["React", "Component Architecture", "State Management"],
    "match_score": "88%",
    "ats_tips": ["Use standard section headings", "Include more metrics"]
  },
  "usage": {
    "input_tokens": 1250,
    "output_tokens": 2800
  }
}
```

## Security Measures

### Input Validation
- File type checking (PDF, DOCX, TXT only)
- File size limit (5MB max)
- Text sanitization
- Required field validation

### API Protection
- Rate limiting (20 requests per 15 minutes)
- CORS configuration
- API key environment variable storage
- Error message sanitization

### File Handling
- In-memory storage (no disk writes)
- Automatic cleanup
- Buffer overflow protection

## Performance Considerations

### Frontend Optimization
- Code splitting (automatic with React)
- Lazy loading for routes
- Efficient re-rendering with React hooks
- Debounced input fields

### Backend Optimization
- Streaming responses for large files
- Connection pooling
- Efficient file parsing
- Memory management for uploads

### API Usage
- Average token usage per request: ~3,000-6,000 tokens
- Estimated cost per request: $0.003-$0.006
- Response time: 3-10 seconds (depends on resume length)

## Scalability

### Current Limitations
- Single server instance
- In-memory file processing
- Synchronous API calls

### Scaling Strategies
1. **Horizontal Scaling**: Deploy multiple server instances
2. **Load Balancing**: Use nginx or cloud load balancers
3. **Caching**: Cache common job descriptions
4. **Queue System**: Implement job queue (Bull, BeeQueue)
5. **CDN**: Serve static frontend assets via CDN
6. **Database**: Add PostgreSQL for user accounts/history

## Monitoring & Analytics

### Backend Metrics to Track
- API response times
- Error rates
- Token usage
- Rate limit hits
- File upload success/failure rates

### Frontend Metrics to Track
- Page load times
- User journey completion
- Feature usage
- Browser compatibility issues

### Recommended Tools
- Backend: Winston (logging), Morgan (HTTP logs)
- Frontend: Google Analytics, Sentry (error tracking)
- API: Anthropic Console (usage dashboard)
- Infrastructure: Railway/Vercel built-in monitoring

## Error Handling

### Backend Errors
```javascript
try {
  // API call
} catch (error) {
  if (error.status === 401) {
    return res.status(500).json({ error: 'API key invalid' });
  }
  if (error.status === 429) {
    return res.status(429).json({ error: 'Rate limit exceeded' });
  }
  // Generic error
  return res.status(500).json({ error: 'Processing failed' });
}
```

### Frontend Error Handling
- Toast notifications for user feedback
- Fallback UI for failed requests
- Retry mechanism for network errors
- Graceful degradation

## Future Enhancements

### Planned Features
1. **User Authentication**: Save tailored resumes to account
2. **Resume Templates**: Professional formatting options
3. **Cover Letter Generation**: Match resumes with cover letters
4. **Job Tracking**: Track applications and follow-ups
5. **LinkedIn Integration**: Import profile data
6. **PDF Export**: Export with proper formatting
7. **A/B Testing**: Compare different versions
8. **Email Integration**: Send directly to employers

### Technical Improvements
1. **Database Integration**: PostgreSQL for persistence
2. **Caching Layer**: Redis for performance
3. **Queue System**: Background job processing
4. **WebSocket**: Real-time progress updates
5. **Testing**: Unit, integration, and E2E tests
6. **CI/CD**: Automated deployment pipeline
7. **Docker**: Containerization for easy deployment
8. **API Versioning**: Support multiple API versions

## Development Best Practices

### Code Organization
- Separation of concerns (routes, controllers, services)
- DRY principle (reusable components)
- Error boundaries in React
- Consistent naming conventions

### Version Control
- Feature branches
- Semantic versioning
- Detailed commit messages
- Pull request reviews

### Testing Strategy
- Unit tests for utilities
- Integration tests for API endpoints
- E2E tests for critical user flows
- Mock API calls in development

---

**Built with modern web technologies and AI-powered by Claude 4.5 Sonnet**
