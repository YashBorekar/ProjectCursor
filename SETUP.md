# Setup Guide

## Prerequisites

- Go 1.21 or higher
- Node.js 18 or higher
- Firebase project with Firestore enabled
- Firebase service account credentials JSON file

## Initial Setup

### 1. Firebase Setup

1. Create a Firebase project at https://console.firebase.google.com
2. Enable Firestore Database
3. Go to Project Settings > Service Accounts
4. Generate a new private key and download the JSON file
5. Save the JSON file as `backend/config/firebase-credentials.json`

### 2. Backend Setup

```bash
cd backend

# Install dependencies and generate go.sum
go mod tidy

# Copy environment file
cp .env.example .env

# Edit .env and set:
# - FIREBASE_CREDENTIALS_PATH=./config/firebase-credentials.json
# - FIRESTORE_SUBCOLLECTION_ID=appdirect_ai_workshop (or your preferred identifier)
# - ADMIN_PASSWORD=<your-secure-password>

# Run the backend
go run main.go
```

The backend will start on `http://localhost:8080`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env and set:
# - VITE_API_URL=http://localhost:8080/api

# Run the frontend
npm run dev
```

The frontend will start on `http://localhost:5173`

## Docker Setup

### Build and Run with Docker Compose

```bash
# Make sure you have your firebase-credentials.json in backend/config/
# Set environment variables in docker-compose.yml or use a .env file

docker-compose up --build
```

This will:
- Build and start the backend on port 8080
- Build and start the frontend on port 3000

### Environment Variables for Docker

Create a `.env` file in the project root:

```env
FIRESTORE_SUBCOLLECTION_ID=appdirect_ai_workshop
ADMIN_PASSWORD=your_secure_password_here
VITE_API_URL=http://localhost:8080/api
```

## Security Notes

⚠️ **Important Security Practices:**

1. **Never commit** `firebase-credentials.json` to version control
2. **Never commit** `.env` files with real credentials
3. **Never commit** admin passwords in Docker images
4. Use strong, unique passwords for production
5. Rotate Firebase credentials regularly
6. Use environment variables or secrets management in production

## Firestore Structure

The application uses the following Firestore structure:

```
Collection: {FIRESTORE_SUBCOLLECTION_ID}
  ├── attendees (subcollection)
  ├── speakers (subcollection)
  └── sessions (subcollection)
```

Where `FIRESTORE_SUBCOLLECTION_ID` is set via the environment variable.

## Testing

### Test Backend API

```bash
# Health check
curl http://localhost:8080/health

# Get attendee count
curl http://localhost:8080/api/attendees/count

# Register an attendee
curl -X POST http://localhost:8080/api/attendees \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","designation":"Software Engineer"}'
```

### Admin Access

1. Navigate to the homepage
2. Scroll to the footer
3. Click "Admin Login"
4. Enter the admin password
5. Access admin panel at `/admin`

## Troubleshooting

### Backend Issues

- **Firestore connection error**: Check that `firebase-credentials.json` is in the correct path
- **Port already in use**: Change `PORT` in `.env` or kill the process using port 8080

### Frontend Issues

- **API connection error**: Verify `VITE_API_URL` matches your backend URL
- **CORS errors**: Ensure backend CORS configuration includes your frontend URL

### Firestore Issues

- **Permission denied**: Check that your Firebase service account has proper permissions
- **Collection not found**: Firestore will create collections automatically on first write

