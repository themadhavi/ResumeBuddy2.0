const express = require('express');
const cors = require('cors');
const multer = require('multer');
const Anthropic = require('@anthropic-ai/sdk');
const mammoth = require('mammoth');
const pdfParse = require('pdf-parse');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Configure multer for file uploads
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only PDF, DOCX, and TXT files are allowed.'));
        }
    }
});

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 20, // limit each IP to 20 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Initialize Anthropic client
const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
});

// Helper function to extract text from different file types
async function extractTextFromFile(file) {
    const { buffer, mimetype } = file;

    try {
        if (mimetype === 'application/pdf') {
            const data = await pdfParse(buffer);
            return data.text;
        } else if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            const result = await mammoth.extractRawText({ buffer });
            return result.value;
        } else if (mimetype === 'text/plain') {
            return buffer.toString('utf-8');
        }
    } catch (error) {
        throw new Error(`Failed to extract text from file: ${error.message}`);
    }
}

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok',
        timestamp: new Date().toISOString(),
        apiKeyConfigured: !!process.env.ANTHROPIC_API_KEY
    });
});

// Upload and parse resume file
app.post('/api/upload-resume', upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const text = await extractTextFromFile(req.file);
        
        res.json({ 
            success: true,
            text,
            filename: req.file.originalname,
            size: req.file.size
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ 
            error: 'Failed to process file',
            details: error.message 
        });
    }
});

// Tailor resume endpoint
app.post('/api/tailor-resume', async (req, res) => {
    try {
        const { resume, jobDescription } = req.body;

        if (!resume || !jobDescription) {
            return res.status(400).json({ 
                error: 'Both resume and job description are required' 
            });
        }

        if (!process.env.ANTHROPIC_API_KEY) {
            return res.status(500).json({ 
                error: 'API key not configured. Please set ANTHROPIC_API_KEY in environment variables.' 
            });
        }

        const message = await anthropic.messages.create({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 8000,
            temperature: 0.7,
            messages: [{
                role: 'user',
                content: `You are an expert resume writer and career coach. Analyze the provided resume and job description, then create a tailored version that maximizes the candidate's chances.

IMPORTANT RULES:
1. NEVER fabricate experience, skills, or qualifications
2. Only reframe, reorganize, and emphasize existing content
3. Add relevant keywords naturally from the job description
4. Maintain professional tone and formatting
5. Keep all dates and factual information accurate

Your task:
1. Analyze the job description for key requirements, skills, and keywords
2. Rewrite the resume summary/objective to align perfectly with this role
3. Reorder and emphasize relevant skills prominently
4. Rephrase work experience to highlight relevant accomplishments using action verbs
5. Add ATS-friendly keywords naturally throughout
6. Ensure the resume passes ATS screening for this specific job

Provide your response in this EXACT JSON format (no markdown, no extra text):
{
  "tailored_resume": "Complete tailored resume text with proper formatting",
  "summary": "Brief explanation of the tailoring strategy used",
  "changes": [
    {
      "section": "Section name (e.g., Summary, Skills, Experience)",
      "modification": "Detailed description of changes made",
      "impact": "Why this change improves the resume"
    }
  ],
  "keywords_added": ["keyword1", "keyword2", "..."],
  "match_score": "Estimated percentage match (e.g., 85%)",
  "ats_tips": ["tip1", "tip2", "..."]
}

RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}`
            }]
        });

        // Extract text from response
        let resultText = '';
        for (const block of message.content) {
            if (block.type === 'text') {
                resultText += block.text;
            }
        }

        // Clean and parse JSON
        const cleanedText = resultText.replace(/```json|```/g, '').trim();
        const result = JSON.parse(cleanedText);

        res.json({
            success: true,
            data: result,
            usage: {
                input_tokens: message.usage.input_tokens,
                output_tokens: message.usage.output_tokens
            }
        });

    } catch (error) {
        console.error('Tailor resume error:', error);
        
        if (error.message.includes('JSON')) {
            return res.status(500).json({ 
                error: 'Failed to parse AI response',
                details: 'The AI returned an invalid format. Please try again.'
            });
        }

        res.status(500).json({ 
            error: 'Failed to tailor resume',
            details: error.message 
        });
    }
});

// Analyze resume endpoint (provides feedback without tailoring)
app.post('/api/analyze-resume', async (req, res) => {
    try {
        const { resume } = req.body;

        if (!resume) {
            return res.status(400).json({ error: 'Resume is required' });
        }

        const message = await anthropic.messages.create({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 4000,
            messages: [{
                role: 'user',
                content: `Analyze this resume and provide detailed feedback. Return ONLY valid JSON:

{
  "overall_score": "Score out of 100",
  "strengths": ["strength1", "strength2"],
  "weaknesses": ["weakness1", "weakness2"],
  "suggestions": ["suggestion1", "suggestion2"],
  "ats_score": "ATS compatibility score",
  "formatting_issues": ["issue1", "issue2"]
}

RESUME:
${resume}`
            }]
        });

        let resultText = '';
        for (const block of message.content) {
            if (block.type === 'text') {
                resultText += block.text;
            }
        }

        const cleanedText = resultText.replace(/```json|```/g, '').trim();
        const result = JSON.parse(cleanedText);

        res.json({ success: true, analysis: result });

    } catch (error) {
        console.error('Analyze resume error:', error);
        res.status(500).json({ 
            error: 'Failed to analyze resume',
            details: error.message 
        });
    }
});

// Error handling middleware
app.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ error: 'File too large. Maximum size is 5MB.' });
        }
    }
    
    console.error('Server error:', error);
    res.status(500).json({ 
        error: 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? error.message : 'An error occurred'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════╗
║   Resume Tailor API Server Running         ║
║   Port: ${PORT}                               
║   Environment: ${process.env.NODE_ENV || 'development'}             
║   API Key: ${process.env.ANTHROPIC_API_KEY ? '✓ Configured' : '✗ Missing'}      
╚════════════════════════════════════════════╝
    `);
});

module.exports = app;
