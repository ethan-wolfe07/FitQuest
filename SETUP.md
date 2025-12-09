# 🚀 FitQuest Installation & Deployment Guide

Complete setup guide for getting FitQuest running locally and deploying to production.

## 📋 Table of Contents
1. [Local Development Setup](#local-development-setup)
2. [MongoDB Setup](#mongodb-setup)
3. [Running Locally](#running-locally)
4. [Frontend Deployment](#frontend-deployment)
5. [Backend Deployment](#backend-deployment)
6. [Troubleshooting](#troubleshooting)

---

## 🔧 Local Development Setup

### Prerequisites
- Node.js 18+ ([Download](https://nodejs.org/))
- Git ([Download](https://git-scm.com/))
- Code Editor (VS Code, WebStorm, etc.)
- MongoDB Account (free tier at [Atlas](https://www.mongodb.com/cloud/atlas))

### Step 1: Clone Repository (or create new)
```bash
# Create project directory
mkdir fitquest
cd fitquest
```

### Step 2: Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

**Edit `server/.env`:**
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/fitquest?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_make_it_long_and_random_8274923749
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Step 3: Frontend Setup

```bash
# Navigate to client directory (from root)
cd ../client

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

**Edit `client/.env`:**
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🗄️ MongoDB Setup

### Using MongoDB Atlas (Recommended)

1. **Create Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up with email or GitHub

2. **Create Organization & Project**
   - Click "Create Organization"
   - Name it "FitQuest"

3. **Create Cluster**
   - Click "Create Cluster"
   - Select "Shared" (Free)
   - Choose region close to you
   - Click "Create Cluster"

4. **Create Database User**
   - Go to "Database Access" (left menu)
   - Click "Add New Database User"
   - Username: `fitquest_user`
   - Password: Generate strong password
   - Limit to Project: FitQuest
   - Click "Add User"

5. **Setup Network Access**
   - Go to "Network Access" (left menu)
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for dev only!)
   - Click "Confirm"

6. **Get Connection String**
   - Go to "Clusters" (left menu)
   - Click "Connect" button
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your database user password
   - Replace `<database>` with `fitquest`

**Example Connection String:**
```
mongodb+srv://fitquest_user:YourPassword123@fitquest.1a2b3c4d.mongodb.net/fitquest?retryWrites=true&w=majority
```

### Using Local MongoDB

```bash
# Install MongoDB Community Edition
# macOS: brew install mongodb-community
# Windows: Download installer from https://www.mongodb.com/try/download/community

# Start MongoDB service
mongod

# Connection string
MONGO_URI=mongodb://localhost:27017/fitquest
```

---

## 🏃 Running Locally

### Terminal 1: Start Backend

```bash
cd server
npm run dev
```

Expected output:
```
✅ Connected to MongoDB
🚀 FitQuest Server running on http://localhost:5000
📝 Environment: development
```

### Terminal 2: Start Frontend

```bash
cd client
npm run dev
```

Expected output:
```
  VITE v5.0.0  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Open in Browser

Visit `http://localhost:5173` in your browser.

---

## 📤 Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Build the frontend**
   ```bash
   cd client
   npm run build
   ```

2. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign up with GitHub

3. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

4. **Deploy**
   ```bash
   cd client
   vercel
   ```

5. **Set Environment Variables in Vercel**
   - Project Settings → Environment Variables
   - Add `VITE_API_URL` = `your_backend_url`

### Option 2: Netlify

1. **Build the frontend**
   ```bash
   cd client
   npm run build
   ```

2. **Drag & Drop Deploy**
   - Go to https://app.netlify.com
   - Drag `dist` folder to deploy
   - Set environment variables in Netlify UI

3. **Configure for React Router**
   - Create `_redirects` file in `public/`:
   ```
   /* /index.html 200
   ```

---

## 🚀 Backend Deployment

### Option 1: Render (Easiest)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/fitquest.git
   git push -u origin main
   ```

2. **Create Render Account**
   - Go to https://render.com
   - Sign up with GitHub

3. **Create New Web Service**
   - Click "Create +" → "Web Service"
   - Connect GitHub repository
   - Name: `fitquest-api`
   - Environment: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Click "Create Web Service"

4. **Add Environment Variables**
   - Settings tab → Environment
   - Add each variable from `.env`:
     - `MONGO_URI`
     - `JWT_SECRET`
     - `JWT_EXPIRE`
     - `PORT`
     - `NODE_ENV`=`production`
     - `FRONTEND_URL`=`your_frontend_url`

5. **Deploy**
   - Render auto-deploys on git push
   - View logs in Render dashboard

### Option 2: Railway

1. **Connect GitHub**
   - Go to https://railway.app
   - Click "New Project"
   - "Deploy from GitHub"

2. **Configure Variables**
   - Add environment variables same as above

3. **Deploy**
   - Railway auto-deploys

### Option 3: AWS/Heroku/DigitalOcean

See official documentation for each platform.

---

## 🔗 Connecting Frontend to Backend in Production

After deploying backend, update frontend environment:

**Vercel:**
```
VITE_API_URL=https://fitquest-api.render.com/api
```

**Netlify:**
```
VITE_API_URL=https://fitquest-api.render.com/api
```

Also update backend `FRONTEND_URL`:
```
FRONTEND_URL=https://fitquest.vercel.app
```

---

## ✅ Testing in Production

1. **Test Authentication**
   - Sign up new account
   - Verify email doesn't error
   - Login with credentials

2. **Test Quest Completion**
   - Complete a quest
   - Verify XP added
   - Check level increase

3. **Test PWA**
   - Install on home screen (mobile)
   - Check offline functionality
   - Verify service worker caching

---

## 🐛 Troubleshooting

### Backend Won't Start

**Error: Cannot find module 'express'**
```bash
cd server
npm install
```

**Error: MONGO_URI is not defined**
- Check `.env` file exists
- Verify all variables are set
- Restart server after changing `.env`

**Error: Connection refused (MongoDB)**
- Check MongoDB is running
- Verify connection string
- Test MongoDB URI in MongoDB Compass

### Frontend Won't Start

**Error: Cannot find module 'react'**
```bash
cd client
npm install
```

**Error: Cannot connect to API**
- Check backend is running on port 5000
- Verify `VITE_API_URL` is correct
- Check browser console for CORS errors

**Blank white screen**
- Check browser console for errors
- Clear cache: Ctrl+Shift+Delete
- Restart dev server

### CORS Errors in Production

**Error: "Access to XMLHttpRequest ... has been blocked by CORS"**

In `server/server.js`, update CORS:
```javascript
const corsOptions = {
  origin: process.env.FRONTEND_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
```

Then update `FRONTEND_URL` in production environment variables.

### Service Worker Not Updating

```javascript
// Force refresh service worker
navigator.serviceWorker.getRegistrations().then(registrations => {
  for(let registration of registrations) {
    registration.unregister();
  }
});
```

---

## 📊 Production Checklist

- [ ] Backend deployed and running
- [ ] Frontend deployed and running
- [ ] Database backed up
- [ ] Environment variables set in production
- [ ] CORS configured correctly
- [ ] SSL certificate enabled
- [ ] Monitoring set up
- [ ] Error tracking (Sentry)
- [ ] Performance monitoring
- [ ] Tested signup/login flow
- [ ] Tested quest completion
- [ ] PWA installable
- [ ] Service worker working
- [ ] Domain configured (optional)

---

## 📞 Support Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [Express Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Vercel Documentation](https://vercel.com/docs)
- [Render Documentation](https://render.com/docs)

---

**You're all set! Happy coding! 🚀💪**
