# 🌟 Rich Days - Reflective Journaling App

A beautiful, production-ready journaling app for capturing and reflecting on daily meaningful moments.

![Rich Days App](https://img.shields.io/badge/Status-Production%20Ready-success)
![Tech Stack](https://img.shields.io/badge/Stack-React%20%2B%20Supabase-blue)

## ✨ Features

### Core Features
- 📝 **Capture Moments**: Log meaningful daily experiences with categories, activities, and feelings
- 😊 **Daily Mood Tracking**: Record how each day feels with a simple mood selector
- 📊 **Insights Dashboard**: View analytics about your emotional patterns and activities
- 📅 **Timeline View**: Browse your entire history of captured moments
- 🔐 **Multi-User Authentication**: Secure signup/login with data isolation per user

### User Experience
- 🎨 Warm, minimal aesthetic with soft beige/brown colors
- 📱 Mobile-first responsive design
- ⚡ Fast, smooth interactions
- 🔒 Privacy-focused (your data is yours alone)

## 🏗️ Architecture

### Frontend
- **React 18** with TypeScript
- **React Router 7** for navigation
- **Tailwind CSS v4** for styling
- **Lucide React** for icons
- **Vite** for lightning-fast builds

### Backend
- **Supabase Edge Functions** (serverless Hono web server)
- **Supabase Auth** for user management
- **Supabase KV Store** for data persistence
- **Full authentication** with protected routes

### Data Flow
```
Frontend (React) → API Client → Edge Function → KV Store
                      ↓
                  Auth Layer (Supabase Auth)
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- A Supabase account (free tier works great)

### Development Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd rich-days
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Environment is pre-configured**
   The app uses Supabase environment variables that are already set up.

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 📦 Project Structure

```
/src
  /app
    /components
      /ui              # Reusable UI components (buttons, inputs, etc.)
      Navigation.tsx   # Bottom navigation bar
      ProtectedRoute.tsx # Auth wrapper for protected pages
    /lib
      api.ts           # API client for backend communication
      constants.ts     # App constants (categories, feelings, moods)
      AuthContext.tsx  # Authentication state management
    /pages
      Home.tsx         # Main dashboard with mood selector
      AddMoment.tsx    # Form to add new moments
      Insights.tsx     # Analytics and patterns
      Timeline.tsx     # Historical view of all moments
      Login.tsx        # User login page
      Signup.tsx       # User registration page
    App.tsx           # Root component
    Root.tsx          # Layout wrapper
    routes.tsx        # Route configuration
  /styles
    theme.css         # Design tokens and theme
    fonts.css         # Font imports
    tailwind.css      # Tailwind directives

/supabase/functions/server
  index.tsx          # Hono web server with all API routes
  kv_store.tsx       # Key-value store utilities (protected file)

/utils/supabase
  info.tsx           # Supabase connection info (protected file)
```

## 🔑 Authentication Flow

1. **New User**: 
   - Visit `/signup` → Create account → Automatically signed in → Redirected to home

2. **Returning User**: 
   - Visit `/login` → Sign in → Redirected to home
   - Session persists across browser refreshes

3. **Protected Routes**:
   - `/` (Home), `/add`, `/insights`, `/timeline` all require authentication
   - Unauthenticated users are redirected to `/login`

4. **Sign Out**:
   - Click the logout icon in the top-right of the home page

## 🗄️ Data Model

All data is scoped per user using the pattern: `user:{userId}:{type}:{id}`

### Moment
```typescript
{
  id: string;              // Format: user:{userId}:moment:{timestamp}
  userId: string;
  category: string;        // e.g., "People", "Create", "Move"
  activity: string;        // e.g., "Deep conversation", "Writing"
  feeling: string;         // e.g., "Grateful", "Energized"
  note: string;           // Optional reflection
  timestamp: string;      // ISO date string
  createdAt: string;      // ISO date string
}
```

### Mood Entry
```typescript
{
  date: string;           // Format: YYYY-MM-DD
  mood: string;          // "Good", "Okay", or "Tough"
  updatedAt: string;     // ISO date string
}
```

## 🛠️ API Endpoints

All endpoints require authentication (except `/signup`):

- `POST /make-server-e0c52f5f/signup` - Create new user
- `POST /make-server-e0c52f5f/moments` - Create a moment
- `GET /make-server-e0c52f5f/moments` - Get all user's moments
- `POST /make-server-e0c52f5f/mood` - Save daily mood
- `GET /make-server-e0c52f5f/mood/:date` - Get mood for specific date
- `GET /make-server-e0c52f5f/insights` - Get analytics (last 30 days)

## 🎨 Design System

### Colors
- **Background**: `#FAF8F6` (warm off-white)
- **Primary**: `#8B7355` (warm brown)
- **Secondary**: `#C9A882` (soft tan)
- **Text Primary**: `#4A4032` (dark brown)
- **Text Secondary**: `#8B7355` (medium brown)
- **Borders**: `#E8E4DF` (light beige)

### Typography
- Sans-serif system font stack
- Rounded corners on all interactive elements (1rem - 1.5rem radius)

## 🚢 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

**Quick Deploy Options:**
- **Vercel** (recommended): Connect GitHub repo → Auto-deploy
- **Netlify**: Connect GitHub repo → Auto-deploy
- **Supabase Hosting**: All-in-one solution

## 🔐 Security Notes

- ✅ All API routes are protected with authentication
- ✅ Data is isolated per user (no cross-user data leaks)
- ✅ Access tokens are securely managed
- ✅ Service role key is kept server-side only (never exposed to frontend)
- ⚠️ Email confirmation is disabled (no email server configured)

## 🧪 Testing Your Deployment

After deploying:

1. Sign up with two different accounts
2. Add moments to each account
3. Verify each user only sees their own data
4. Test mood tracking and insights for each user
5. Verify sign out/sign in works correctly

## 🤝 Contributing

This is your personal project! Feel free to customize:

- Change colors in `/src/styles/theme.css`
- Add new categories/feelings in `/src/app/lib/constants.ts`
- Add new features (photos, tags, search, etc.)
- Customize the UI components in `/src/app/components/ui/`

## 📝 License

Private project - customize as you wish!

## 🎯 Next Steps

Now that your app is production-ready, consider:

1. **Deploy it** using the deployment guide
2. **Share with friends** for beta testing
3. **Add custom features**:
   - Photo uploads for moments
   - Export data (JSON/PDF)
   - Dark mode
   - Social auth (Google, GitHub)
   - Reminder notifications
4. **Monetize** (if desired):
   - Premium features
   - Unlimited storage
   - Advanced analytics

---

Built with ❤️ using React, Supabase, and Tailwind CSS
