# Admin Panel - Documents Export

This admin panel allows authenticated users to export all documents from the Firebase "documents" collection as a JSON file.

## Features

- 🔐 Email/password authentication (Firebase Authentication)
- 📥 One-click export of the entire "documents" collection to JSON
- 🔄 Real-time feedback with loading states
- 🎨 Clean, responsive UI built with React and Tailwind CSS
- 📊 Exports include document IDs and all fields with preserved data types

## Setup

### 1. Firebase Configuration

Update your `.env` file with your Firebase project credentials:

```bash
PUBLIC_FIREBASE_API_KEY=your_api_key_from_firebase_console
PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
PUBLIC_FIREBASE_PROJECT_ID=your_project_id
PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
PUBLIC_FIREBASE_APP_ID=your_app_id
```

You can find these values in your Firebase project settings:
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click the gear icon → Project Settings
4. Copy the credentials from the "Your apps" section

### 2. Set Up Firestore

Ensure you have a Firestore collection named `documents` with the data you want to export.

### 3. Create Admin Users

In Firebase Console:
1. Go to Authentication → Users
2. Click "Add user"
3. Create an email/password user for admin access

### 4. Firestore Security Rules (Optional)

If you want to restrict the admin page to specific users, add security rules:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /documents/{document=**} {
      allow read: if request.auth != null;
      allow write: if false;
    }
  }
}
```

## Usage

### Access the Admin Panel

Navigate to: `http://localhost:3000/admin` (or your deployed domain)

### Sign In

1. Enter your Firebase admin email and password
2. Click "Sign In"

### Export Documents

1. Click the "Export as JSON" button
2. The browser will automatically download a file named `documents_[timestamp].json`
3. The file contains:
   - `exportDate`: ISO timestamp of when the export was performed
   - `collectionName`: Name of the collection ("documents")
   - `documentCount`: Number of documents exported
   - `documents`: Array of all documents with their IDs and fields

## File Structure

```
src/
├── lib/
│   ├── firebase.ts              # Firebase initialization
│   └── firebaseExport.ts        # Export logic
├── components/
│   └── AdminPanel.tsx           # React admin UI component
└── pages/
    └── admin.astro              # Admin page route
```

## Security Considerations

- ✅ Authentication required (Firebase Authentication)
- ✅ All sensitive credentials stored in environment variables
- ✅ Read-only access to the "documents" collection (no write/delete permissions)
- ⚠️ Consider restricting IP addresses or adding additional auth layers for production
- ⚠️ The admin page is publicly accessible; consider adding rate limiting

## Development

Run the development server:

```bash
npm run dev
```

Navigate to `http://localhost:3000/admin`

## Build for Production

```bash
npm run build
npm run preview
```

## Troubleshooting

### "Failed to export documents" error
- Verify Firebase credentials in `.env` file
- Check that the "documents" collection exists in Firestore
- Ensure Firestore security rules allow reading from the collection

### Login fails
- Double-check email and password
- Verify the user exists in Firebase Authentication
- Check browser console for specific error messages

### Export doesn't download
- Check browser console for errors
- Ensure pop-ups are not blocked
- Verify the browser allows file downloads

## Environment Variables

All Firebase configuration is stored in `.env` as public environment variables (prefixed with `PUBLIC_`):

| Variable | Description |
|----------|-------------|
| `PUBLIC_FIREBASE_API_KEY` | Firebase API key |
| `PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase authentication domain |
| `PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID |
| `PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `PUBLIC_FIREBASE_APP_ID` | Firebase app ID |

## Future Enhancements

- [ ] Add CSV export format
- [ ] Filter/search documents before export
- [ ] Schedule automatic backups
- [ ] Export specific fields only
- [ ] Batch export multiple collections
- [ ] Add export history/logs
