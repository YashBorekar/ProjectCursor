package handlers

import (
	"appdirect-workshop/internal/models"

	"github.com/gin-gonic/gin"
)

func (h *Handler) GetSpeakers(c *gin.Context) {
	speakers, err := h.db.GetSpeakers(c.Request.Context())
	if err != nil {
		c.JSON(500, gin.H{"error": "Failed to fetch speakers"})
		return
	}

	c.JSON(200, speakers)
}

func (h *Handler) CreateSpeaker(c *gin.Context) {
	var speaker models.Speaker
	if err := c.ShouldBindJSON(&speaker); err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}

	if speaker.Name == "" || speaker.Title == "" {
		c.JSON(400, gin.H{"error": "Name and Title are required"})
		return
	}

	if err := h.db.CreateSpeaker(c.Request.Context(), &speaker); err != nil {
		c.JSON(500, gin.H{"error": "Failed to create speaker"})
		return
	}

	c.JSON(201, speaker)
}

func (h *Handler) UpdateSpeaker(c *gin.Context) {
	id := c.Param("id")
	var speaker models.Speaker
	if err := c.ShouldBindJSON(&speaker); err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}

	speaker.ID = id
	if err := h.db.UpdateSpeaker(c.Request.Context(), &speaker); err != nil {
		c.JSON(500, gin.H{"error": "Failed to update speaker"})
		return
	}

	c.JSON(200, speaker)
}

func (h *Handler) DeleteSpeaker(c *gin.Context) {
	id := c.Param("id")
	if err := h.db.DeleteSpeaker(c.Request.Context(), id); err != nil {
		c.JSON(500, gin.H{"error": "Failed to delete speaker"})
		return
	}

	c.JSON(200, gin.H{"message": "Speaker deleted successfully"})
}
