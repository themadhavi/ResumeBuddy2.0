# AI Resume Tailor

An intelligent application that uses AI to tailor your resume to match specific job descriptions. The app analyzes job requirements and modifies each section of your resume to maximize your chances of getting an interview.

## Features

- 📄 **Resume Upload**: Support for PDF, DOCX, and TXT files, or paste directly
- 💼 **Job Description Analysis**: AI analyzes requirements and keywords
- 🎯 **Smart Tailoring**: Modifies each resume section to match the job
- 📊 **Detailed Analysis**: See exactly what changed and why
- 🔑 **Keyword Optimization**: Adds relevant keywords from the job description
- 💾 **Export Options**: Copy or download your tailored resume
- ✅ **Truth Preservation**: Never adds fake experience, only reframes existing content

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- An Anthropic API key ([Get one here](https://console.anthropic.com/))

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure API key**
   ```bash
   # Copy the example env file
   cp .env.example .env
   
   # Edit .env and add your Anthropic API key
   # ANTHROPIC_API_KEY=your_actual_api_key_here
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open the application**
   - The server will start on `http://localhost:3000`
   - Open `resume-tailor.html` in your browser
   - Or navigate to `http://localhost:3000` if you've set up static file serving

## Usage

1. **Upload/Paste Your Resume**
   - Upload a file (PDF, DOCX, TXT) or paste your resume text directly

2. **Add Job Description**
   - Paste the complete job description for the position you're applying to

3. **Click "Tailor My Resume"**
   - The AI will analyze both documents and create a tailored version

4. **Review Results**
   - See your tailored resume
   - Review the match score
   - Check what keywords were added
   - See section-by-section modifications

5. **Export**
   - Copy to clipboard or download as a text file

## How It Works

The application uses Claude AI to:

1. **Analyze** the job description for key requirements, skills, and keywords
2. **Reframe** your resume summary/objective to align with the role
3. **Emphasize** relevant skills and experience
4. **Optimize** work experience descriptions to highlight relevant accomplishments
5. **Add** important keywords naturally throughout the resume
6. **Maintain** truthfulness - no fake experience is ever added

## API Endpoints

### POST `/api/tailor-resume`
Tailors a resume to match a job description.

**Request Body:**
```json
{
  "resume": "Your resume text...",
  "jobDescription": "Job description text..."
}
```

**Response:**
```json
{
  "tailored_resume": "Complete tailored resume...",
  "changes": [
    {
      "section": "Summary",
      "modification": "Description of changes..."
    }
  ],
  "keywords_added": ["keyword1", "keyword2"],
  "match_score": "85%"
}
```

### GET `/api/health`
Health check endpoint.

## File Structure

```
resume-tailor/
├── server.js              # Backend API server
├── package.json           # Node.js dependencies
├── .env.example          # Example environment variables
├── .env                  # Your API key (don't commit!)
├── resume-tailor.html    # Frontend application
└── README.md            # This file
```

## Security Notes

- Never commit your `.env` file with your API key
- The API key should only be stored on the server
- Add `.env` to your `.gitignore`

## Troubleshooting

### "Cannot connect to server"
- Make sure the backend server is running: `npm start`
- Check that the server is on port 3000
- Verify the frontend is making requests to `http://localhost:3000`

### "API Key Error"
- Check that your `.env` file exists
- Verify your API key is correct
- Make sure there are no extra spaces in the `.env` file

### "Resume not being parsed correctly"
- For PDFs, you may need to convert to text first
- Try pasting the text directly instead of uploading

## Technologies Used

- **Backend**: Node.js, Express
- **AI**: Claude 4.5 Sonnet (Anthropic API)
- **Frontend**: HTML, Tailwind CSS, Vanilla JavaScript

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this for personal or commercial projects.

## Support

For issues with the Anthropic API, check their [documentation](https://docs.anthropic.com/).
