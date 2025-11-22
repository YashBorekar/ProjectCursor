# Stage 1: Build Frontend
FROM node:18-alpine AS builder-frontend
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Build Backend
FROM golang:1.21-alpine AS builder-backend
WORKDIR /app/backend
COPY backend/go.mod backend/go.sum ./
RUN go mod download
COPY backend/ ./
RUN CGO_ENABLED=0 GOOS=linux go build -o appdirect-workshop .

# Stage 3: Final Image
FROM alpine:latest
WORKDIR /app
RUN apk --no-cache add ca-certificates

# Copy binary
COPY --from=builder-backend /app/backend/appdirect-workshop .

# Copy frontend build
COPY --from=builder-frontend /app/frontend/dist ./dist

# Expose port
EXPOSE 8080

# Run
CMD ["./appdirect-workshop"]
