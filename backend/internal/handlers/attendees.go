package handlers

import (
	"time"

	"appdirect-workshop/internal/models"

	"github.com/gin-gonic/gin"
)

func (h *Handler) GetAttendeeCount(c *gin.Context) {
	count, err := h.db.GetAttendeeCount(c.Request.Context())
	if err != nil {
		c.JSON(500, gin.H{"error": "Failed to count attendees"})
		return
	}

	c.JSON(200, gin.H{"count": count})
}

func (h *Handler) RegisterAttendee(c *gin.Context) {
	var req models.RegisterRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}

	// Check if email already exists
	exists, err := h.db.CheckEmailExists(c.Request.Context(), req.Email)
	if err != nil {
		c.JSON(500, gin.H{"error": "Failed to check email"})
		return
	}

	if exists {
		c.JSON(409, gin.H{"error": "Email already registered"})
		return
	}

	// Create attendee
	attendee := models.Attendee{
		Name:        req.Name,
		Email:       req.Email,
		Designation: req.Designation,
		RegisteredAt: time.Now(),
	}

	if err := h.db.CreateAttendee(c.Request.Context(), &attendee); err != nil {
		c.JSON(500, gin.H{"error": "Failed to register attendee"})
		return
	}

	c.JSON(201, attendee)
}

func (h *Handler) GetAllAttendees(c *gin.Context) {
	attendees, err := h.db.GetAllAttendees(c.Request.Context())
	if err != nil {
		c.JSON(500, gin.H{"error": "Failed to fetch attendees"})
		return
	}

	c.JSON(200, attendees)
}

func (h *Handler) GetAttendeeStats(c *gin.Context) {
	stats, err := h.db.GetAttendeeStats(c.Request.Context())
	if err != nil {
		c.JSON(500, gin.H{"error": "Failed to fetch stats"})
		return
	}

	c.JSON(200, stats)
}
