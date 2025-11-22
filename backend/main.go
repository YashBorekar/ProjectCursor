package main

import (
	"context"
	"log"
	"os"

	"appdirect-workshop/internal/config"
	"appdirect-workshop/internal/database"
	"appdirect-workshop/internal/handlers"
	"appdirect-workshop/internal/middleware"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	// Load environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using environment variables")
	}

	cfg := config.Load()

	// Initialize Firestore
	ctx := context.Background()
	db, err := database.NewFirestoreClient(ctx, cfg)
	if err != nil {
		log.Fatalf("Failed to initialize Firestore: %v", err)
	}
	defer db.Close()

	// Initialize handlers
	h := handlers.New(db, cfg)

	// Setup router
	router := gin.Default()

	// CORS configuration
	corsConfig := cors.DefaultConfig()
	corsConfig.AllowOrigins = []string{"http://localhost:3000", "http://localhost:5173", "http://localhost:4173"}
	corsConfig.AllowMethods = []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"}
	corsConfig.AllowHeaders = []string{"Origin", "Content-Type", "Accept", "Authorization"}
	corsConfig.AllowCredentials = true
	router.Use(cors.New(corsConfig))

	// API routes
	api := router.Group("/api")
	{
		// Public routes
		api.GET("/attendees/count", h.GetAttendeeCount)
		api.POST("/attendees", h.RegisterAttendee)
		api.GET("/sessions", h.GetSessions)
		api.GET("/speakers", h.GetSpeakers)

		// Admin routes (password protected)
		admin := api.Group("/admin")
		admin.Use(middleware.AdminAuth(cfg.AdminPassword))
		{
			admin.GET("/attendees", h.GetAllAttendees)
			admin.GET("/attendees/stats", h.GetAttendeeStats)
			admin.POST("/speakers", h.CreateSpeaker)
			admin.PUT("/speakers/:id", h.UpdateSpeaker)
			admin.DELETE("/speakers/:id", h.DeleteSpeaker)
			admin.POST("/sessions", h.CreateSession)
			admin.PUT("/sessions/:id", h.UpdateSession)
			admin.DELETE("/sessions/:id", h.DeleteSession)
		}
	}

	// Health check
	router.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok"})
	})

	// Serve static files
	router.Static("/assets", "./dist/assets")
	router.StaticFile("/favicon.ico", "./dist/favicon.ico")
	
	// SPA fallback
	router.NoRoute(func(c *gin.Context) {
		// Check if request path starts with /api, if so return 404
		if len(c.Request.URL.Path) >= 4 && c.Request.URL.Path[:4] == "/api" {
			c.JSON(404, gin.H{"error": "Not found"})
			return
		}
		c.File("./dist/index.html")
	})

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Server starting on port %s", port)
	if err := router.Run(":" + port); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}

