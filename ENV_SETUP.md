# Environment Variables Setup Guide

## Where to Create .env Files

The `.env` files are **NOT** included in the repository (they're in `.gitignore` for security). You need to create them yourself based on the example files.

### Backend .env File

**Location:** `/backend/.env`

Create this file:
```bash
cd backend
cp .env.example .env
# Or create manually
nano .env  # or use your preferred editor
```

**Content:**
```env
PORT=8080
FIREBASE_CREDENTIALS_PATH=./config/firebase-credentials.json
FIRESTORE_SUBCOLLECTION_ID=appdirect_ai_workshop
ADMIN_PASSWORD=your_secure_password_here
```

**Important:**
- Replace `your_secure_password_here` with a strong password for admin access
- Make sure `firebase-credentials.json` exists in `backend/config/` directory
- The `FIRESTORE_SUBCOLLECTION_ID` is the identifier for your event (can be any unique string)

### Frontend .env File

**Location:** `/frontend/.env`

Create this file:
```bash
cd frontend
cp .env.example .env
# Or create manually
nano .env  # or use your preferred editor
```

**Content:**
```env
VITE_API_URL=http://localhost:8080/api
```

**Important:**
- For local development, keep `http://localhost:8080/api`
- For production, change to your backend URL (e.g., `https://api.yourdomain.com/api`)
- If using Docker, you might need `http://backend:8080/api` (internal Docker network)

## Quick Setup Commands

### Backend
```bash
cd backend
cp .env.example .env
# Edit .env and update ADMIN_PASSWORD and FIREBASE_CREDENTIALS_PATH
```

### Frontend
```bash
cd frontend
cp .env.example .env
# Edit .env if your backend runs on a different port/URL
```

## Verification

After creating `.env` files:

1. **Backend** - Check that the file exists:
   ```bash
   ls -la backend/.env
   ```

2. **Frontend** - Check that the file exists:
   ```bash
   ls -la frontend/.env
   ```

## Firebase Credentials

You also need to create the Firebase credentials file:

**Location:** `/backend/config/firebase-credentials.json`

1. Go to Firebase Console → Project Settings → Service Accounts
2. Click "Generate new private key"
3. Download the JSON file
4. Save it as `backend/config/firebase-credentials.json`

⚠️ **Never commit this file to version control!**

## Troubleshooting

### "No .env file found" warning
- This is normal if you haven't created `.env` yet
- The application will use default values or environment variables set in your shell
- Create the `.env` file as described above

### Environment variables not loading
- Make sure `.env` files are in the correct directories (`backend/` and `frontend/`)
- Make sure file names start with a dot (`.env` not `env`)
- Restart your development server after creating/modifying `.env` files

