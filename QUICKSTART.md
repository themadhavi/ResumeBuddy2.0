# ⚡ Quick Start Guide

Get your ResumeTailor application running in 5 minutes!

## 📋 Prerequisites Checklist
- [ ] Node.js installed (v14+) - [Download](https://nodejs.org/)
- [ ] Anthropic API key - [Get one](https://console.anthropic.com/)
- [ ] Terminal/Command Prompt access
- [ ] Two terminal windows (for running both servers)

---

## 🚀 Setup (First Time Only)

### Method 1: Automated Setup (Recommended)
```bash
cd resume-tailor-app
./setup.sh
```

### Method 2: Manual Setup
```bash
# 1. Install server dependencies
cd resume-tailor-app/server
npm install

# 2. Configure API key
cp .env.example .env
# Edit .env and add: ANTHROPIC_API_KEY=your_key_here

# 3. Install client dependencies
cd ../client
npm install
```

---

## ▶️ Running the Application

You need TWO terminal windows running simultaneously:

### Terminal 1: Backend Server
```bash
cd resume-tailor-app/server
npm start
```
✅ Server running at `http://localhost:5000`

### Terminal 2: Frontend App
```bash
cd resume-tailor-app/client
npm start
```
✅ App opens at `http://localhost:3000`

---

## 🎯 Using the Application

### Tailor a Resume
1. Go to `http://localhost:3000/tailor`
2. Upload your resume (PDF/DOCX/TXT) or paste text
3. Paste the job description
4. Click "Tailor My Resume"
5. Download your optimized resume!

### Analyze a Resume
1. Go to `http://localhost:3000/analyze`
2. Upload your resume
3. Click "Analyze Resume"
4. Review feedback and suggestions

---

## 🔧 Troubleshooting

### "Cannot connect to server"
- Make sure Terminal 1 (backend) is running
- Check that it shows: `Resume Tailor API Server Running`

### "API key not configured"
- Edit `server/.env`
- Make sure you have: `ANTHROPIC_API_KEY=sk-ant-...`
- No quotes, no spaces

### Port already in use
```bash
# Kill process on port 5000
npx kill-port 5000

# Kill process on port 3000
npx kill-port 3000
```

### Frontend won't load
```bash
# Clear cache and reinstall
cd client
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## 📁 Project Structure
```
resume-tailor-app/
├── client/          → React frontend (Port 3000)
├── server/          → Express backend (Port 5000)
├── README.md        → Full documentation
├── DEPLOYMENT.md    → Deployment guide
└── setup.sh         → Automated setup
```

---

## 🌐 Deploying to Production

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions on deploying to:
- Railway (Backend)
- Vercel (Frontend)
- Other platforms

---

## 📊 Features at a Glance

| Feature | Description |
|---------|-------------|
| **AI Tailoring** | Customizes resume for each job |
| **ATS Optimization** | Ensures compatibility with tracking systems |
| **Resume Analysis** | Provides detailed feedback and scoring |
| **File Support** | PDF, DOCX, TXT uploads |
| **Keyword Matching** | Adds relevant job-specific keywords |
| **Export Options** | Download or copy tailored resumes |

---

## 💡 Tips for Best Results

1. **Use complete resumes** - More content = better tailoring
2. **Include full job descriptions** - More details = better matching
3. **Review AI suggestions** - AI enhances but you decide
4. **Test with real jobs** - Use actual job postings you're applying to
5. **Keep original resume** - Always save your base version

---

## 🆘 Need Help?

- **API Issues**: Check [Anthropic Status](https://status.anthropic.com/)
- **Setup Problems**: Review [README.md](./README.md)
- **Deployment**: See [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Bugs**: Check console logs in browser (F12)

---

## 📈 Usage Statistics

After running:
- Backend shows request count
- Frontend displays processing time
- Check Anthropic Console for API usage

---

**🎉 You're all set! Start tailoring resumes and landing interviews!**
