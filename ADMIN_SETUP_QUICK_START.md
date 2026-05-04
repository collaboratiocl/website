# 🚀 Admin Panel Quick Start Guide

Your Firebase admin panel is ready! Follow these steps to get it working:

## Step 1: Configure Firebase Credentials

Edit your `.env` file and add your Firebase credentials:

```bash
# .env file location: /src/.env (or project root)
PUBLIC_FIREBASE_API_KEY=AIzaSyD...
PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
PUBLIC_FIREBASE_PROJECT_ID=your-project
PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123def456
```

**Where to find these:**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click ⚙️ Settings → Project Settings
4. Scroll to "Your apps" section
5. Click the web app (or create one if needed)
6. Copy the config values

## Step 2: Create an Admin User

In Firebase Console:
1. Go to **Authentication** → **Users**
2. Click **Add user**
3. Create an email/password account (e.g., admin@yoursite.com)
4. Remember the credentials

## Step 3: Set Up Firestore

Make sure you have:
1. A Firestore database created
2. A collection named `documents` with your data

## Step 4: Test It Out

### Local Development
```bash
npm run dev
# Visit: http://localhost:3000/admin
```

### Production Build
```bash
npm run build
npm run preview
# Visit the admin page on your deployed site
```

## Step 5: Sign In & Export

1. Navigate to `/admin`
2. Sign in with your admin credentials
3. Click "Export as JSON"
4. A JSON file will download automatically

## 📁 What Was Added

```
src/
├── lib/
│   ├── firebase.ts           # Firebase initialization
│   └── firebaseExport.ts     # Export logic
├── components/
│   └── AdminPanel.tsx        # Admin UI (React)
└── pages/
    └── admin.astro           # Admin page route
```

Plus:
- Updated `astro.config.mjs` to include React
- Added Firebase dependency to `package.json`
- Updated `.env` with Firebase placeholders

## ✨ Features

✅ Email/password authentication  
✅ One-click export to JSON  
✅ Shows export progress  
✅ Responsive design with Tailwind CSS  
✅ Real-time error messages  

## 🔒 Security

The admin panel:
- Requires Firebase Authentication
- Only reads from Firestore (no write/delete)
- Uses environment variables for sensitive data
- Runs client-side (no exposed backend keys)

## 📊 Export Format

The JSON file includes:
```json
{
  "exportDate": "2024-01-15T10:30:00.000Z",
  "collectionName": "documents",
  "documentCount": 42,
  "documents": [
    {
      "id": "doc_id_1",
      "title": "Example Document",
      "createdAt": "2024-01-15T10:00:00.000Z"
      // ... all document fields
    }
  ]
}
```

## 🆘 Troubleshooting

**"Login failed" error**
- Verify email/password is correct
- Check the user exists in Firebase Authentication
- Ensure `.env` variables are set correctly

**"Failed to export documents" error**
- Confirm the `documents` collection exists in Firestore
- Check Firestore security rules allow reading
- Verify Firebase credentials in `.env`

**Export doesn't download**
- Check browser console for errors (F12)
- Make sure pop-ups aren't blocked
- Try a different browser

## 📝 For More Details

See `ADMIN_PANEL_README.md` for complete documentation.

---

**Questions?** Check the browser console (F12) for detailed error messages.
