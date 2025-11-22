package handlers

import (
	"appdirect-workshop/internal/models"

	"github.com/gin-gonic/gin"
)

func (h *Handler) GetSessions(c *gin.Context) {
	sessions, err := h.db.GetSessions(c.Request.Context())
	if err != nil {
		c.JSON(500, gin.H{"error": "Failed to fetch sessions"})
		return
	}

	c.JSON(200, sessions)
}

func (h *Handler) CreateSession(c *gin.Context) {
	var session models.Session
	if err := c.ShouldBindJSON(&session); err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}

	if session.Title == "" || session.Time == "" {
		c.JSON(400, gin.H{"error": "Title and Time are required"})
		return
	}

	if err := h.db.CreateSession(c.Request.Context(), &session); err != nil {
		c.JSON(500, gin.H{"error": "Failed to create session"})
		return
	}

	c.JSON(201, session)
}

func (h *Handler) UpdateSession(c *gin.Context) {
	id := c.Param("id")
	var session models.Session
	if err := c.ShouldBindJSON(&session); err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}

	session.ID = id
	if err := h.db.UpdateSession(c.Request.Context(), &session); err != nil {
		c.JSON(500, gin.H{"error": "Failed to update session"})
		return
	}

	c.JSON(200, session)
}

func (h *Handler) DeleteSession(c *gin.Context) {
	id := c.Param("id")
	if err := h.db.DeleteSession(c.Request.Context(), id); err != nil {
		c.JSON(500, gin.H{"error": "Failed to delete session"})
		return
	}

	c.JSON(200, gin.H{"message": "Session deleted successfully"})
}
