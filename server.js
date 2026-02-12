const express = require('express');
const cors = require('cors');
const Anthropic = require('@anthropic-ai/sdk');
require('dotenv').config();

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.static('public'));

// Initialize Anthropic client
const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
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

        const message = await anthropic.messages.create({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 4000,
            messages: [{
                role: 'user',
                content: `You are a professional resume writer. I will provide you with a resume and a job description. Your task is to tailor the resume to match the job description by:

1. Analyzing the job requirements and key skills needed
2. Modifying the resume's summary/objective to align with the role
3. Reordering and emphasizing relevant skills
4. Adjusting work experience descriptions to highlight relevant accomplishments
5. Adding relevant keywords from the job description
6. Maintaining truthfulness - don't add fake experience, only reframe existing content

Please respond in the following JSON format:
{
  "tailored_resume": "The complete tailored resume text",
  "changes": [
    {
      "section": "Section name",
      "modification": "Description of what was changed"
    }
  ],
  "keywords_added": ["keyword1", "keyword2"],
  "match_score": "Estimated % match with job description"
}

RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}

Respond ONLY with the JSON object, no other text.`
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

        res.json(result);

    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ 
            error: 'Failed to tailor resume',
            details: error.message 
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.listen(PORT, () => {
    console.log(`Resume Tailor API server running on http://localhost:${PORT}`);
    console.log(`Make sure to set your ANTHROPIC_API_KEY in the .env file`);
});
