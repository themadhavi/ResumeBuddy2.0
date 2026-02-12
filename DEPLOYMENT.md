# 🚀 Deployment Guide

This guide covers deploying ResumeTailor to various platforms.

## Table of Contents
- [Backend Deployment](#backend-deployment)
- [Frontend Deployment](#frontend-deployment)
- [Environment Variables](#environment-variables)
- [Common Issues](#common-issues)

---

## Backend Deployment

### Option 1: Railway (Recommended)

1. **Install Railway CLI**
   ```bash
   npm i -g @railway/cli
   ```

2. **Login to Railway**
   ```bash
   railway login
   ```

3. **Deploy Server**
   ```bash
   cd server
   railway init
   railway up
   ```

4. **Set Environment Variables**
   ```bash
   railway variables set ANTHROPIC_API_KEY=your_key_here
   railway variables set NODE_ENV=production
   railway variables set CLIENT_URL=https://your-frontend.vercel.app
   ```

5. **Get your backend URL**
   ```bash
   railway domain
   ```

### Option 2: Heroku

1. **Install Heroku CLI**
   - Download from https://devcenter.heroku.com/articles/heroku-cli

2. **Create Heroku App**
   ```bash
   cd server
   heroku create your-app-name
   ```

3. **Set Environment Variables**
   ```bash
   heroku config:set ANTHROPIC_API_KEY=your_key_here
   heroku config:set NODE_ENV=production
   ```

4. **Create Procfile**
   ```
   web: node server.js
   ```

5. **Deploy**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

### Option 3: Render

1. **Go to** https://render.com
2. **Create a new Web Service**
3. **Connect your GitHub repository**
4. **Configure:**
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. **Add Environment Variables:**
   - `ANTHROPIC_API_KEY`
   - `NODE_ENV=production`
   - `CLIENT_URL=https://your-frontend.vercel.app`

---

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy Client**
   ```bash
   cd client
   vercel
   ```

3. **Configure Build Settings**
   - Build Command: `npm run build`
   - Output Directory: `build`
   - Install Command: `npm install`

4. **Set Environment Variables** (if needed)
   - `REACT_APP_API_URL=https://your-backend.railway.app`

5. **Production Deployment**
   ```bash
   vercel --prod
   ```

### Option 2: Netlify

1. **Build the app**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod --dir=build
   ```

3. **Or use Netlify UI:**
   - Drag and drop the `build` folder to netlify.com

4. **Configure Redirects**
   Create `client/public/_redirects`:
   ```
   /*  /index.html  200
   ```

### Option 3: GitHub Pages

1. **Install gh-pages**
   ```bash
   cd client
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/resume-tailor",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

---

## Environment Variables

### Server (.env)
```env
# Required
ANTHROPIC_API_KEY=sk-ant-xxx

# Optional (with defaults)
PORT=5000
NODE_ENV=production
CLIENT_URL=https://your-frontend-url.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=20
```

### Client (Optional)
If you need to configure the API URL (usually handled by proxy in development):

Create `client/.env.production`:
```env
REACT_APP_API_URL=https://your-backend-url.com
```

Then update `client/src/pages/TailorResume.js` and `AnalyzeResume.js`:
```javascript
const API_URL = process.env.REACT_APP_API_URL || '';
const response = await axios.post(`${API_URL}/api/tailor-resume`, {...});
```

---

## Connecting Frontend to Backend

### Update CORS Settings

In `server/server.js`, update the CORS configuration:

```javascript
app.use(cors({
    origin: [
        'http://localhost:3000',
        'https://your-frontend.vercel.app',
        'https://your-frontend.netlify.app'
    ],
    credentials: true
}));
```

### Update Client Proxy

For production, remove the proxy from `client/package.json` and use full URLs:

```javascript
// Instead of: 
await axios.post('/api/tailor-resume', {...})

// Use:
await axios.post('https://your-backend.railway.app/api/tailor-resume', {...})
```

---

## Common Issues

### Issue: CORS Errors

**Solution**: Ensure your backend's CORS settings include your frontend URL:

```javascript
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true
}));
```

### Issue: API Key Not Working

**Solution**: 
1. Verify the API key is set correctly in environment variables
2. Check for extra spaces or quotes
3. Test the key directly: `curl -H "x-api-key: YOUR_KEY" https://api.anthropic.com/v1/messages`

### Issue: Build Fails on Vercel/Netlify

**Solution**:
1. Check that all dependencies are in `package.json`
2. Ensure build command is correct: `npm run build`
3. Check build logs for specific errors

### Issue: 502 Bad Gateway

**Solution**:
1. Ensure backend server is running
2. Check backend logs for crashes
3. Verify environment variables are set
4. Check that the backend URL in frontend is correct

### Issue: File Upload Not Working in Production

**Solution**:
1. Check file size limits on your hosting platform
2. Ensure `multer` is properly configured
3. Verify CORS headers allow file uploads

---

## Performance Optimization

### Backend
1. **Enable compression**:
   ```javascript
   const compression = require('compression');
   app.use(compression());
   ```

2. **Add caching headers**:
   ```javascript
   app.use((req, res, next) => {
       res.set('Cache-Control', 'no-store');
       next();
   });
   ```

### Frontend
1. **Code splitting** (already enabled in React)
2. **Lazy loading** for routes:
   ```javascript
   const TailorResume = React.lazy(() => import('./pages/TailorResume'));
   ```

3. **Optimize images and assets**

---

## Monitoring

### Backend Monitoring
- Use Railway/Heroku/Render built-in logs
- Add logging with Winston or Morgan
- Monitor API usage in Anthropic Console

### Frontend Monitoring
- Use Vercel Analytics
- Google Analytics
- Sentry for error tracking

---

## Security Checklist

- [ ] API keys stored in environment variables (never in code)
- [ ] CORS properly configured for your domain only
- [ ] Rate limiting enabled
- [ ] File upload size limits enforced
- [ ] Input validation on all endpoints
- [ ] HTTPS enabled (automatic on Vercel/Railway/Netlify)
- [ ] Environment variables set to production values

---

## Estimated Costs

### Free Tiers Available:
- **Railway**: $5 free credits/month
- **Vercel**: Unlimited for personal projects
- **Netlify**: 100GB bandwidth/month
- **Render**: Free tier available
- **Anthropic API**: Pay per usage (~$0.003 per request)

### Estimated Monthly Costs (100 users):
- Backend hosting: $0-5
- Frontend hosting: $0
- Anthropic API: $10-30 (depending on usage)
- **Total**: $10-35/month

---

For more help, check:
- [Railway Docs](https://docs.railway.app/)
- [Vercel Docs](https://vercel.com/docs)
- [Anthropic API Docs](https://docs.anthropic.com/)
