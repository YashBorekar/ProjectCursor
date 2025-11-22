# Architecture Overview

## System Architecture

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│   React SPA     │ ◄─────► │  Golang API     │ ◄─────► │   Firestore DB  │
│   (Frontend)    │  HTTP   │   (Backend)     │  gRPC   │   (Database)    │
└─────────────────┘         └─────────────────┘         └─────────────────┘
```

## Frontend Architecture

### Technology Stack
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **Charts**: Recharts
- **HTTP Client**: Axios
- **Routing**: React Router DOM

### Components Structure
```
src/
├── components/
│   ├── Hero.tsx              # Hero section with CTA
│   ├── SessionsSpeakers.tsx  # Sessions & speakers grid
│   ├── Registration.tsx      # Registration form with live count
│   ├── Location.tsx          # Event location with map
│   ├── Footer.tsx            # Footer with admin login
│   └── AdminPanel.tsx        # Full admin dashboard
├── api/
│   ├── client.ts             # Axios instance with auth
│   ├── attendees.ts          # Attendee API calls
│   ├── speakers.ts           # Speaker API calls
│   └── sessions.ts           # Session API calls
└── types/
    └── index.ts              # TypeScript types
```

### Features
- ✅ Responsive design (mobile-first)
- ✅ Smooth animations and transitions
- ✅ Live attendee count polling
- ✅ Success/error popups
- ✅ Password-protected admin panel
- ✅ Real-time data updates

## Backend Architecture

### Technology Stack
- **Language**: Go 1.21
- **Framework**: Gin Web Framework
- **Database**: Firebase Firestore
- **Authentication**: Basic Auth for admin

### Project Structure
```
backend/
├── main.go                   # Entry point
├── internal/
│   ├── config/              # Configuration management
│   ├── database/            # Firestore client
│   ├── handlers/            # Request handlers
│   │   ├── attendees.go     # Attendee endpoints
│   │   ├── speakers.go      # Speaker endpoints
│   │   └── sessions.go      # Session endpoints
│   ├── models/              # Data models
│   └── middleware/          # Auth middleware
└── config/
    └── firebase-credentials.json  # Firebase SA key
```

### API Endpoints

#### Public Endpoints
- `GET /api/attendees/count` - Get total attendee count
- `POST /api/attendees` - Register new attendee
- `GET /api/sessions` - Get all sessions with speakers
- `GET /api/speakers` - Get all speakers

#### Admin Endpoints (Password Protected)
- `GET /api/admin/attendees` - Get all attendees
- `GET /api/admin/attendees/stats` - Get attendee statistics
- `POST /api/admin/speakers` - Create speaker
- `PUT /api/admin/speakers/:id` - Update speaker
- `DELETE /api/admin/speakers/:id` - Delete speaker
- `POST /api/admin/sessions` - Create session
- `PUT /api/admin/sessions/:id` - Update session
- `DELETE /api/admin/sessions/:id` - Delete session

## Database Schema

### Firestore Structure
```
events (Collection)
  └── {FIRESTORE_SUBCOLLECTION_ID} (Document)
      ├── attendees (Subcollection)
      │   └── {attendeeId} (Document)
      │       ├── id: string
      │       ├── name: string
      │       ├── email: string
      │       ├── designation: string
      │       └── registeredAt: timestamp
      ├── speakers (Subcollection)
      │   └── {speakerId} (Document)
      │       ├── id: string
      │       ├── name: string
      │       ├── title: string
      │       ├── bio: string
      │       └── imageUrl: string (optional)
      └── sessions (Subcollection)
          └── {sessionId} (Document)
              ├── id: string
              ├── title: string
              ├── description: string
              ├── time: string
              └── speakerIds: array<string>
```

## Security Architecture

### Authentication
- **Admin Panel**: Basic Authentication
  - Password stored in environment variable
  - Base64 encoded Authorization header
  - Middleware validation on all admin routes

### Security Practices
- ✅ No credentials in repository
- ✅ Environment variables for all secrets
- ✅ CORS configuration
- ✅ Input validation on backend
- ✅ Email uniqueness check
- ✅ HTTPS recommended for production

## Deployment

### Docker Architecture
```
┌─────────────────────────┐
│   Docker Compose        │
│                         │
│  ┌──────────┐          │
│  │ Frontend │ :3000    │
│  │ (nginx)  │          │
│  └──────────┘          │
│         │               │
│         ▼               │
│  ┌──────────┐          │
│  │ Backend  │ :8080    │
│  │ (Golang) │          │
│  └──────────┘          │
│         │               │
│         ▼               │
│  ┌──────────┐          │
│  │ Firestore│          │
│  │ (Cloud)  │          │
│  └──────────┘          │
└─────────────────────────┘
```

### Environment Variables

**Backend:**
- `PORT`: Server port (default: 8080)
- `FIREBASE_CREDENTIALS_PATH`: Path to Firebase SA JSON
- `FIRESTORE_SUBCOLLECTION_ID`: Event identifier
- `ADMIN_PASSWORD`: Admin access password

**Frontend:**
- `VITE_API_URL`: Backend API URL

## Data Flow

### Registration Flow
1. User fills registration form
2. Frontend validates input
3. POST request to `/api/attendees`
4. Backend checks email uniqueness
5. Backend creates attendee document in Firestore
6. Backend returns created attendee
7. Frontend shows success popup
8. Frontend updates attendee count

### Admin Flow
1. User enters password in footer
2. Password stored in localStorage
3. Navigate to `/admin`
4. Frontend includes Basic Auth header in all requests
5. Backend middleware validates password
6. Admin panel fetches all data
7. CRUD operations on speakers/sessions
8. Real-time statistics display

## Performance Considerations

- **Frontend:**
  - Code splitting with React Router
  - Lazy loading for heavy components
  - Optimized re-renders with React hooks
  - Tailwind CSS purging for smaller bundles

- **Backend:**
  - Efficient Firestore queries
  - Connection pooling
  - CORS caching
  - Error handling and logging

- **Database:**
  - Indexed queries on email field
  - Efficient document structure
  - Subcollection isolation for events

