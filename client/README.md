# FitQuest Frontend

> React + Vite + TailwindCSS Progressive Web App

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```

3. **Configure API URL:**
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

Frontend will be available at `http://localhost:5173`

## 📁 Project Structure

```
client/
├── src/
│   ├── components/        # Reusable React components
│   │   ├── Navbar.jsx
│   │   ├── QuestCard.jsx
│   │   ├── XPBar.jsx
│   │   ├── RouletteWheel.jsx
│   │   ├── LevelUpModal.jsx
│   │   └── StatsPanel.jsx
│   ├── pages/            # Page components
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── RoulettePage.jsx
│   │   └── ProfilePage.jsx
│   ├── hooks/            # Custom React hooks
│   │   └── useAuth.jsx
│   ├── utils/            # Helper functions
│   │   ├── api.js        # API client and endpoints
│   │   └── helpers.js    # Utility functions
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── public/
│   ├── manifest.json     # PWA manifest
│   └── service-worker.js # Service worker
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## 🎨 Components

### Navbar
Navigation bar with logo, links, and user profile.
- Responsive mobile menu
- User avatar display
- Logout functionality

### QuestCard
Beautiful quest display component.
- Quest name, type, difficulty
- XP reward display
- Complete button with loading state

### XPBar
Animated progress bar to next level.
- Current XP / Required XP display
- Percentage progress visualization
- Level indicator

### RouletteWheel
Interactive SVG-based spinning wheel.
- Smooth spin animation
- Random quest selection
- Real-time selected quest display

### LevelUpModal
Celebratory modal when leveling up.
- Confetti animation
- Level display
- Auto-close after 3 seconds

### StatsPanel
Grid layout showing key statistics.
- Level card
- Total XP card
- Streak card
- Quests completed card

## 📄 Pages

### LandingPage
- Hero section with CTA
- Feature descriptions
- How it works section
- Sign up/Login links

### LoginPage
- Email and password form
- Error handling
- Link to signup
- Form validation

### SignupPage
- Username, email, password form
- Password confirmation
- Input validation
- Error messages

### DashboardPage
- User stats overview
- Current quest display
- XP bar progress
- Quick action links
- Level up detection

### RoulettePage
- Full roulette wheel
- Spin button
- Selected quest display
- Complete button

### ProfilePage
- User profile header with avatar
- Stats summary
- Quest history list
- Edit profile functionality

## 🎣 Hooks

### useAuth
Custom hook for authentication context.
```javascript
const { user, token, loading, login, logout, updateUser } = useAuth();
```

Features:
- User state management
- Login/logout functionality
- localStorage persistence
- Protected route support

## 🛠️ Utilities

### api.js
Axios instance with:
- Base URL configuration
- JWT token injection
- Auto-redirect on 401
- All API endpoints

### helpers.js
Utility functions:
- `calculateXPProgress()` - Calculate level progress
- `getDifficultyColor()` - Get difficulty CSS class
- `getTypeEmoji()` - Get emoji for workout type
- `formatDate()` - Format timestamps
- `formatRelativeTime()` - "2 hours ago" format
- `saveAuthData()` - Store auth in localStorage
- `getAuthData()` - Retrieve auth from localStorage
- `isAuthenticated()` - Check if user is logged in

## 🔐 Authentication Flow

1. User signs up/logs in
2. Backend returns JWT token and user data
3. Frontend stores in localStorage via `useAuth`
4. Token automatically added to API requests
5. Protected routes check auth state
6. On 401 response, user redirected to login

## 🌐 Routing

```
/                  → LandingPage
/login             → LoginPage
/signup            → SignupPage
/dashboard         → DashboardPage (Protected)
/roulette          → RoulettePage (Protected)
/profile           → ProfilePage (Protected)
*                  → Redirect to /
```

## 💅 Styling

### TailwindCSS Configuration
- Primary color: #6366f1 (Indigo)
- Secondary color: #ec4899 (Pink)
- Success color: #10b981 (Green)
- Warning color: #f59e0b (Amber)
- Danger color: #ef4444 (Red)

### Custom Animations
- `pulse-scale` - Expanding pulse effect
- `level-up` - Level up celebration
- `bounce-smooth` - Smooth bounce animation

### Responsive Design
- Mobile-first approach
- Breakpoints: sm, md, lg
- Flexbox and grid layouts

## 📱 PWA Features

### Manifest
- App name and description
- Icons (192x192, 512x512)
- Theme and background colors
- Installable as standalone app

### Service Worker
- Offline caching
- Network-first strategy for API
- Cache-first strategy for assets
- Background sync support

### Installation
**Desktop:**
- Look for install icon in address bar
- Click to install

**Mobile:**
- Tap menu → "Add to Home Screen"
- Or use native install prompt

## 🚀 Production Build

### Create optimized build
```bash
npm run build
```

Generates `dist/` folder with optimized files.

### Preview build locally
```bash
npm run preview
```

## 🧪 Development Tips

### Hot Module Replacement
- Vite automatically reloads on file changes
- Component state preserved during HMR

### Browser DevTools
- React DevTools for component inspection
- Network tab for API monitoring
- Application tab for PWA debugging

### Testing API
- Use browser Network tab
- Test endpoints in frontend before production
- Check localStorage for auth data

## 🐛 Troubleshooting

### CORS Errors
- Check `VITE_API_URL` in `.env`
- Verify backend CORS is configured
- Ensure backend is running

### Auth Issues
- Clear localStorage: `localStorage.clear()`
- Check JWT token expiration
- Re-login to refresh token

### Service Worker Issues
- Hard refresh: Ctrl+Shift+R
- Clear application cache
- Check manifest.json syntax

### Build Errors
- Delete `node_modules` and `dist`
- Run `npm install` again
- Check for TypeScript errors

## 📦 Dependencies

- **react**: UI library
- **react-dom**: React DOM rendering
- **react-router-dom**: Routing
- **axios**: HTTP client
- **lucide-react**: Icon library
- **tailwindcss**: Utility-first CSS
- **vite**: Build tool

## 📚 Learn More

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [TailwindCSS Documentation](https://tailwindcss.com)
- [React Router Documentation](https://reactrouter.com)

---

**Start building your fitness quest! 🚀💪**
