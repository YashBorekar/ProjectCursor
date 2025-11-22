# AppDirect India AI Workshop - Event Registration System

A production-ready React SPA with Golang backend for event registration and management.

## Architecture

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Golang + Gin Framework
- **Database**: Firebase Firestore
- **Deployment**: Docker-ready

## Environment Variables

### Backend (.env)
```
PORT=8080
FIREBASE_CREDENTIALS_PATH=./config/firebase-credentials.json
FIRESTORE_SUBCOLLECTION_ID=appdirect_ai_workshop
ADMIN_PASSWORD=<your-secure-password>
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:8080/api
```

## Setup

### Backend
```bash
cd backend
go mod download
go run main.go
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Security Notes

⚠️ **Important Security Practices:**

- **Never commit** Firebase credentials or admin passwords
- **Never commit** `.env` files with real credentials
- Use environment variables for all secrets
- Firebase service account key should be stored securely
- Use strong passwords in production

## Quick Start

See [SETUP.md](./SETUP.md) for detailed setup instructions.

### Quick Setup:

1. **Backend:**
   ```bash
   cd backend
   go mod tidy  # Downloads dependencies and generates go.sum
   cp .env.example .env
   # Edit .env with your Firebase credentials path and admin password
   go run main.go
   ```

2. **Frontend:**
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   # Edit .env with your API URL
   npm run dev
   ```

3. **Docker:**
   ```bash
   docker-compose up --build
   ```

