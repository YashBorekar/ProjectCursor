package handlers

import (
	"bytes"
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"appdirect-workshop/internal/config"
	"appdirect-workshop/internal/database"
	"appdirect-workshop/internal/models"

	"github.com/gin-gonic/gin"
)

func setupTest() (*Handler, *database.MockStore, *gin.Engine) {
	gin.SetMode(gin.TestMode)
	mockStore := &database.MockStore{}
	cfg := &config.Config{}
	handler := New(mockStore, cfg)
	router := gin.Default()
	return handler, mockStore, router
}

func TestGetSessions(t *testing.T) {
	handler, mockStore, router := setupTest()
	router.GET("/api/sessions", handler.GetSessions)

	expectedSessions := []models.Session{
		{ID: "1", Title: "Test Session", Time: "10:00 AM"},
	}

	mockStore.GetSessionsFunc = func(ctx context.Context) ([]models.Session, error) {
		return expectedSessions, nil
	}

	w := httptest.NewRecorder()
	req, _ := http.NewRequest("GET", "/api/sessions", nil)
	router.ServeHTTP(w, req)

	if w.Code != http.StatusOK {
		t.Errorf("Expected status 200, got %d", w.Code)
	}

	var sessions []models.Session
	json.Unmarshal(w.Body.Bytes(), &sessions)
	if len(sessions) != 1 {
		t.Errorf("Expected 1 session, got %d", len(sessions))
	}
	if sessions[0].Title != "Test Session" {
		t.Errorf("Expected session title 'Test Session', got '%s'", sessions[0].Title)
	}
}

func TestCreateSpeaker(t *testing.T) {
	handler, mockStore, router := setupTest()
	router.POST("/api/admin/speakers", handler.CreateSpeaker)

	speaker := models.Speaker{
		Name:  "John Doe",
		Title: "Developer",
	}
	body, _ := json.Marshal(speaker)

	mockStore.CreateSpeakerFunc = func(ctx context.Context, s *models.Speaker) error {
		s.ID = "new-id"
		return nil
	}

	w := httptest.NewRecorder()
	req, _ := http.NewRequest("POST", "/api/admin/speakers", bytes.NewBuffer(body))
	router.ServeHTTP(w, req)

	if w.Code != http.StatusCreated {
		t.Errorf("Expected status 201, got %d", w.Code)
	}

	var response models.Speaker
	json.Unmarshal(w.Body.Bytes(), &response)
	if response.ID != "new-id" {
		t.Errorf("Expected ID 'new-id', got '%s'", response.ID)
	}
}

func TestRegisterAttendee(t *testing.T) {
	handler, mockStore, router := setupTest()
	router.POST("/api/attendees", handler.RegisterAttendee)

	attendee := models.RegisterRequest{
		Name:        "Jane Doe",
		Email:       "jane@example.com",
		Designation: "Engineer",
	}
	body, _ := json.Marshal(attendee)

	mockStore.CheckEmailExistsFunc = func(ctx context.Context, email string) (bool, error) {
		return false, nil
	}
	mockStore.CreateAttendeeFunc = func(ctx context.Context, a *models.Attendee) error {
		a.ID = "attendee-id"
		return nil
	}

	w := httptest.NewRecorder()
	req, _ := http.NewRequest("POST", "/api/attendees", bytes.NewBuffer(body))
	router.ServeHTTP(w, req)

	if w.Code != http.StatusCreated {
		t.Errorf("Expected status 201, got %d", w.Code)
	}

	var response models.Attendee
	json.Unmarshal(w.Body.Bytes(), &response)
	if response.ID != "attendee-id" {
		t.Errorf("Expected ID 'attendee-id', got '%s'", response.ID)
	}
}

func TestRegisterAttendee_DuplicateEmail(t *testing.T) {
	handler, mockStore, router := setupTest()
	router.POST("/api/attendees", handler.RegisterAttendee)

	attendee := models.RegisterRequest{
		Name:        "Jane Doe",
		Email:       "jane@example.com",
		Designation: "Engineer",
	}
	body, _ := json.Marshal(attendee)

	mockStore.CheckEmailExistsFunc = func(ctx context.Context, email string) (bool, error) {
		return true, nil
	}

	w := httptest.NewRecorder()
	req, _ := http.NewRequest("POST", "/api/attendees", bytes.NewBuffer(body))
	router.ServeHTTP(w, req)

	if w.Code != http.StatusConflict {
		t.Errorf("Expected status 409, got %d", w.Code)
	}
}
