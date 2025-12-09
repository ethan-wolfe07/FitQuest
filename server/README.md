# FitQuest Backend

> Express.js API server for the FitQuest gamified fitness app

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or MongoDB Atlas)

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```

3. **Configure MongoDB connection:**
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/fitquest?retryWrites=true&w=majority
   JWT_SECRET=your_secret_key_make_it_long_and_random
   JWT_EXPIRE=7d
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

Server will be available at `http://localhost:5000`

## 📁 Project Structure

```
server/
├── models/
│   ├── User.js        # User schema and validation
│   └── Quest.js       # Quest schema and validation
├── routes/
│   ├── authRoutes.js  # Auth endpoints
│   ├── userRoutes.js  # User endpoints
│   └── questRoutes.js # Quest endpoints
├── controllers/
│   ├── authController.js  # Auth logic
│   ├── userController.js  # User logic
│   └── questController.js # Quest logic
├── middleware/
│   └── authMiddleware.js  # JWT verification
├── server.js          # Main app file
├── package.json
└── .env
```

## 🔐 Authentication

Uses JWT (JSON Web Tokens) for stateless authentication.

**How it works:**
1. User signs up/logs in
2. Server returns JWT token
3. Client stores token in localStorage
4. Client includes token in `Authorization: Bearer <token>` header
5. Server verifies token with `verifyToken` middleware

## 📊 Database Models

### User Model
```javascript
{
  username: String (unique, 3-30 chars),
  email: String (unique, validated),
  passwordHash: String (bcryptjs hashed),
  xp: Number (default: 0),
  level: Number (default: 1),
  streak: Number (default: 0),
  lastActive: Date,
  completedQuests: [ObjectId],
  avatar: String (URL),
  totalQuestsCompleted: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Quest Model
```javascript
{
  name: String,
  description: String,
  type: String (Strength|Cardio|Flexibility|Endurance|Sports),
  difficulty: String (Easy|Medium|Hard),
  xpReward: Number,
  isTemplate: Boolean,
  userId: ObjectId,
  completedAt: Date,
  status: String (pending|completed),
  createdAt: Date,
  updatedAt: Date
}
```

## 🛣️ API Routes

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login and get JWT

### Users
- `GET /api/users/:id` - Get user stats
- `PUT /api/users/:id` - Update profile (requires auth)
- `GET /api/users/leaderboard` - Get top 10 users
- `GET /api/users/:id/quests` - Get completed quests

### Quests
- `GET /api/quests` - Get quest templates (filterable)
- `GET /api/quests/random` - Get random quest
- `POST /api/quests/complete` - Complete a quest (requires auth)

## 🔒 Security Features

- **Password Hashing**: bcryptjs with 10 salt rounds
- **JWT Tokens**: 7-day expiration by default
- **Input Validation**: All endpoints validate input
- **CORS Protection**: Whitelist frontend domain
- **Error Handling**: Proper error messages without exposing internals

## 💾 Database Setup (MongoDB Atlas)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Create a database user
4. Get connection string
5. Add to `.env` as `MONGO_URI`

Example connection string:
```
mongodb+srv://username:password@cluster.mongodb.net/fitquest?retryWrites=true&w=majority
```

## 🧪 Testing Endpoints

### Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get Random Quest
```bash
curl http://localhost:5000/api/quests/random
```

### Complete Quest (requires token)
```bash
curl -X POST http://localhost:5000/api/quests/complete \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "userId": "user_id_here",
    "questName": "10 Push-ups",
    "questType": "Strength",
    "questDifficulty": "Easy",
    "questXp": 15
  }'
```

## 📝 XP & Leveling Logic

```javascript
// XP Thresholds
Level 1: 0-99 XP
Level 2: 100-199 XP
Level 3: 200-299 XP
// etc...

// Each quest completion adds XP
Easy: +10-20 XP
Medium: +20-30 XP
Hard: +30-50 XP

// Level up triggers at: level * 100
```

## 🚀 Deployment

### Deploy to Render

1. Push code to GitHub
2. Connect GitHub repo to Render
3. Set environment variables in Render dashboard
4. Render auto-deploys on push

### Environment Variables
```env
MONGO_URI=<your_mongodb_uri>
JWT_SECRET=<your_secret_key>
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=production
FRONTEND_URL=<your_frontend_url>
```

## 📚 Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **dotenv**: Environment variables
- **jsonwebtoken**: JWT generation and verification
- **bcryptjs**: Password hashing
- **cors**: Cross-origin requests
- **axios**: HTTP client (for future AI integration)

## 🛠️ Development

### Run development server
```bash
npm run dev
```

Uses nodemon for auto-restart on changes.

### Scripts
- `npm start` - Run production server
- `npm run dev` - Run development server with nodemon

## 📞 Support

For issues or questions, please check:
1. MongoDB connection string
2. Environment variables in `.env`
3. API endpoint URLs
4. Request headers (especially Authorization)

---

**Happy coding! 🚀**
