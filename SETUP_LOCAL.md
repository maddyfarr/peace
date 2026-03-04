# 🏠 Setting Up Rich Days Locally

## Quick Setup Guide

### Step 1: Download Project Files

You have a few options to get the code locally:

#### Option A: Manual Download from Figma Make
1. In Figma Make, you can view each file
2. Copy the contents manually to your local machine
3. Recreate the folder structure (see below)

#### Option B: Export from Make (if available)
1. Look for an "Export" or "Download" button in Figma Make
2. Download the entire project as a ZIP
3. Extract to your local machine

### Step 2: Project Structure

Create this exact folder structure locally:

```
rich-days/
├── package.json
├── vite.config.ts
├── postcss.config.mjs
├── tsconfig.json (if exists)
├── README.md
├── DEPLOYMENT.md
├── QUICK_START.md
├── TEST_CHECKLIST.md
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   ├── Root.tsx
│   │   ├── routes.tsx
│   │   ├── components/
│   │   │   ├── Navigation.tsx
│   │   │   ├── ProtectedRoute.tsx
│   │   │   ├── figma/
│   │   │   │   └── ImageWithFallback.tsx
│   │   │   └── ui/ (all UI components)
│   │   ├── lib/
│   │   │   ├── api.ts
│   │   │   ├── constants.ts
│   │   │   └── AuthContext.tsx
│   │   └── pages/
│   │       ├── Home.tsx
│   │       ├── AddMoment.tsx
│   │       ├── Insights.tsx
│   │       ├── Timeline.tsx
│   │       ├── Login.tsx
│   │       └── Signup.tsx
│   ├── styles/
│   │   ├── fonts.css
│   │   ├── index.css
│   │   ├── tailwind.css
│   │   └── theme.css
│   └── imports/ (if you have any)
├── supabase/
│   └── functions/
│       └── server/
│           ├── index.tsx
│           └── kv_store.tsx (protected - don't modify)
└── utils/
    └── supabase/
        └── info.tsx (contains your Supabase credentials)
```

### Step 3: Install Dependencies

Once you have all files locally:

```bash
# Navigate to your project folder
cd rich-days

# Install all dependencies
npm install

# Or if you use pnpm
pnpm install

# Or if you use bun
bun install
```

### Step 4: Verify Supabase Configuration

Check that `/utils/supabase/info.tsx` exists and contains your Supabase credentials:

```typescript
export const projectId = 'your-project-id';
export const publicAnonKey = 'your-anon-key';
```

**IMPORTANT:** These credentials are specific to your Supabase project. If they're missing, you'll need to get them from your Supabase dashboard.

### Step 5: Start Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` - you should see the login page!

### Step 6: Test Everything

1. Create an account (signup)
2. Add a moment
3. Check insights
4. View timeline
5. Sign out and sign back in

If everything works, you're all set! 🎉

---

## 🐛 Troubleshooting

### "Module not found" errors
**Solution:** Make sure all files are in the correct folders and run `npm install` again

### "Cannot find Supabase credentials"
**Solution:** Check `/utils/supabase/info.tsx` exists with your project ID and anon key

### Build errors
**Solution:** 
- Ensure you're using Node.js 18 or higher
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### TypeScript errors
**Solution:** If you don't have a `tsconfig.json`, create one:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

---

## 🔄 Sync with Make Environment

If you make changes locally and want to bring them back to Make:
1. Test thoroughly locally
2. Copy modified files back to Make
3. Or commit to GitHub and redeploy

---

## 📦 Key Files to Not Forget

**Critical files:**
- ✅ `package.json` - Dependencies
- ✅ `vite.config.ts` - Build configuration
- ✅ `/src/app/App.tsx` - Main app
- ✅ `/src/app/lib/AuthContext.tsx` - Authentication
- ✅ `/supabase/functions/server/index.tsx` - Backend
- ✅ `/utils/supabase/info.tsx` - Supabase credentials

**Nice to have:**
- All documentation files (`.md`)
- All UI components
- Style files

---

## ✅ You're Ready!

Once you have it running locally:
1. You can develop offline
2. Use your favorite code editor (VS Code, etc.)
3. Git version control
4. Push to GitHub
5. Deploy from there

Good luck! 🚀
