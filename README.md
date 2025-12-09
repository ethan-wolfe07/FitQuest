# 🎮 FitQuest - Gamified Fitness Motivation App

> Transform your workouts into epic quests. Earn XP, build streaks, and level up your fitness journey!

## 🎯 Overview

FitQuest is a Progressive Web App (PWA) that gamifies fitness by turning workouts into quests. Users earn experience points (XP), build daily streaks, and climb the leaderboard while staying motivated to exercise consistently.

## 🏗️ Tech Stack

**Frontend:**
- React 18 with Vite
- TailwindCSS for styling
- React Router for navigation
- Axios for API calls
- Lucide React for icons

**Backend:**
- Node.js & Express.js
- MongoDB with Mongoose ODM
- JWT authentication with bcryptjs
- CORS enabled for cross-origin requests

**Deployment:**
- Frontend: Vercel, Netlify, or similar
- Backend: Render, Railway, or similar
- Database: MongoDB Atlas

## ✨ Features

### 🎮 Core Gamification
- **XP System**: Earn experience points for completing workouts
- **Leveling**: Progress through levels as you accumulate XP
- **Daily Streaks**: Build consecutive daily workout streaks
- **Leaderboard**: Compete with other users (optional)

### 🎰 Interactive Features
- **Workout Roulette**: Spin the wheel to randomly select a workout quest
- **Quest Cards**: Beautiful, interactive quest display with difficulty levels
- **Level Up Animation**: Celebratory animations when leveling up
- **XP Progress Bar**: Visual representation of progress to next level

### 📱 PWA Features
- **Offline Support**: Service worker caching for offline access
- **Installable**: Add to home screen on mobile devices
- **App Manifest**: PWA metadata and icons
- **Responsive Design**: Mobile-first layout

### 👤 User Features
- **Authentication**: Secure JWT-based login/signup
- **User Profiles**: Customizable usernames and avatars
- **Stats Dashboard**: View comprehensive fitness statistics
- **Quest History**: Track completed quests and achievements

## 📂 Project Structure

```
fitquest/
├── server/                    # Node.js + Express backend
│   ├── models/               # Mongoose schemas (User, Quest)
│   ├── routes/               # API routes
│   ├── controllers/          # Business logic
│   ├── middleware/           # JWT authentication
│   ├── server.js            # Main server file
│   ├── package.json
│   └── .env.example
│
├── client/                    # React + Vite frontend
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── utils/           # Helper functions and API calls
│   │   ├── App.jsx          # Main app component
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── public/
│   │   ├── manifest.json    # PWA manifest
│   │   └── service-worker.js # Service worker
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB (local or Atlas)

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure your `.env`:**
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/fitquest?retryWrites=true&w=majority
   JWT_SECRET=your_secret_key_here_make_it_long
   JWT_EXPIRE=7d
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

5. **Start the server:**
   ```bash
   npm run dev
   ```

Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure your `.env`:**
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

5. **Start dev server:**
   ```bash
   npm run dev
   ```

Frontend will run on `http://localhost:5173`

## 📖 API Documentation

### Authentication Endpoints

**POST /api/auth/signup**
```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "confirmPassword": "string"
}
```

**POST /api/auth/login**
```json
{
  "email": "string",
  "password": "string"
}
```

### User Endpoints

**GET /api/users/:id**
- Get user stats and profile

**PUT /api/users/:id** (Protected)
- Update user profile (username, avatar)

**GET /api/users/leaderboard**
- Get top 10 users by level and XP

**GET /api/users/:id/quests**
- Get user's completed quest history

### Quest Endpoints

**GET /api/quests**
- Get all quest templates (with optional filtering)
- Query params: `?type=Strength&difficulty=Medium`

**GET /api/quests/random**
- Get a random quest for the roulette wheel

**POST /api/quests/complete** (Protected)
```json
{
  "userId": "string",
  "questName": "string",
  "questType": "string",
  "questDifficulty": "string",
  "questXp": "number"
}
```

## 🎨 Available Workout Types

- **Strength**: Push-ups, Squats, Pull-ups, Planks
- **Cardio**: Jogging, Running, Jump Ropes
- **Flexibility**: Stretching, Yoga
- **Endurance**: Walking, Hiking, Distance Running
- **Sports**: Basketball, Soccer, Tennis

## 🎯 Difficulty Levels & XP Rewards

- **Easy**: 10-20 XP
- **Medium**: 20-30 XP
- **Hard**: 30-50 XP

## 💡 Key Features Implementation

### XP System
```javascript
// Each quest completion adds XP
Easy Quest: +10-20 XP
Medium Quest: +20-30 XP
Hard Quest: +30-50 XP

// Level threshold: 100 XP per level
Level 1 = 0-99 XP
Level 2 = 100-199 XP
Level 3 = 200-299 XP
...
```

### Streak System
- Increases by 1 for each daily quest completion
- Can be reset if user doesn't complete a quest for a day
- Visible on dashboard for motivation

### Components

**Navbar**: Navigation, user profile, logout
**QuestCard**: Display quest details with complete button
**XPBar**: Animated progress bar to next level
**RouletteWheel**: SVG-based spinning wheel for random quests
**LevelUpModal**: Celebration animation on level up
**StatsPanel**: Grid display of key user statistics

## 🔒 Security

- Passwords hashed with bcryptjs (10 rounds)
- JWT tokens with 7-day expiration
- Protected routes require valid token
- CORS enabled for frontend domain only
- Input validation on all endpoints

## 📱 PWA Installation

### Desktop Chrome:
1. Click the install icon in the address bar
2. Click "Install"

### Mobile:
1. Open in Chrome/Safari
2. Tap menu → "Add to Home Screen" or "Install app"

The app will work offline with cached data and assets.

## 🛠️ Development Tips

### Adding New Workout Types
Edit `server/controllers/questController.js`:
```javascript
const WORKOUT_TEMPLATES = [
  // Add your custom workout here
  { name: 'Your Workout', type: 'TypeName', difficulty: 'Easy', xpReward: 15 },
];
```

### Customizing Animations
Modify `client/tailwind.config.js`:
```javascript
keyframes: {
  'custom-animation': {
    '0%': { transform: 'scale(0)' },
    '100%': { transform: 'scale(1)' },
  },
},
```

### Adding Dark Mode
Extend TailwindCSS theme in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    darkMode: 'class',
  },
},
```

## 🐛 Troubleshooting

### CORS Errors
- Ensure `FRONTEND_URL` in backend `.env` matches your frontend URL
- Check CORS middleware in `server.js`

### Service Worker Not Working
- Ensure `manifest.json` is properly linked in `index.html`
- Clear browser cache and reinstall

### MongoDB Connection Issues
- Verify `MONGO_URI` is correct
- Check MongoDB Atlas IP whitelist
- Ensure database credentials are correct

## 📦 Building for Production

### Frontend Build
```bash
cd client
npm run build
```
Generates optimized build in `dist/` folder.

### Deploy Frontend
- Push to GitHub
- Connect to Vercel/Netlify
- Auto-deploys on push

### Deploy Backend
- Push to GitHub
- Connect to Render/Railway
- Set environment variables in deployment platform

## 🚀 Future Enhancements

- [ ] OpenAI integration for motivational messages
- [ ] Social features (friend requests, challenges)
- [ ] Achievement/Badge system
- [ ] Custom workout creation
- [ ] Workout tracking with reps/duration
- [ ] Mobile app versions (React Native)
- [ ] Voice coaching during workouts
- [ ] Integration with fitness wearables

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

---

**Start your fitness quest today! 🚀💪**
