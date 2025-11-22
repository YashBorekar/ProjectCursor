package database

import (
	"context"
	"appdirect-workshop/internal/models"
)

type MockStore struct {
	GetAttendeeCountFunc func(ctx context.Context) (int64, error)
	CheckEmailExistsFunc func(ctx context.Context, email string) (bool, error)
	CreateAttendeeFunc   func(ctx context.Context, attendee *models.Attendee) error
	GetAllAttendeesFunc  func(ctx context.Context) ([]models.Attendee, error)
	GetAttendeeStatsFunc func(ctx context.Context) (*models.AttendeeStats, error)

	GetSpeakersFunc   func(ctx context.Context) ([]models.Speaker, error)
	CreateSpeakerFunc func(ctx context.Context, speaker *models.Speaker) error
	UpdateSpeakerFunc func(ctx context.Context, speaker *models.Speaker) error
	DeleteSpeakerFunc func(ctx context.Context, id string) error

	GetSessionsFunc   func(ctx context.Context) ([]models.Session, error)
	CreateSessionFunc func(ctx context.Context, session *models.Session) error
	UpdateSessionFunc func(ctx context.Context, session *models.Session) error
	DeleteSessionFunc func(ctx context.Context, id string) error
}

// Ensure MockStore implements Store
var _ Store = (*MockStore)(nil)

func (m *MockStore) GetAttendeeCount(ctx context.Context) (int64, error) {
	if m.GetAttendeeCountFunc != nil {
		return m.GetAttendeeCountFunc(ctx)
	}
	return 0, nil
}

func (m *MockStore) CheckEmailExists(ctx context.Context, email string) (bool, error) {
	if m.CheckEmailExistsFunc != nil {
		return m.CheckEmailExistsFunc(ctx, email)
	}
	return false, nil
}

func (m *MockStore) CreateAttendee(ctx context.Context, attendee *models.Attendee) error {
	if m.CreateAttendeeFunc != nil {
		return m.CreateAttendeeFunc(ctx, attendee)
	}
	return nil
}

func (m *MockStore) GetAllAttendees(ctx context.Context) ([]models.Attendee, error) {
	if m.GetAllAttendeesFunc != nil {
		return m.GetAllAttendeesFunc(ctx)
	}
	return []models.Attendee{}, nil
}

func (m *MockStore) GetAttendeeStats(ctx context.Context) (*models.AttendeeStats, error) {
	if m.GetAttendeeStatsFunc != nil {
		return m.GetAttendeeStatsFunc(ctx)
	}
	return &models.AttendeeStats{}, nil
}

func (m *MockStore) GetSpeakers(ctx context.Context) ([]models.Speaker, error) {
	if m.GetSpeakersFunc != nil {
		return m.GetSpeakersFunc(ctx)
	}
	return []models.Speaker{}, nil
}

func (m *MockStore) CreateSpeaker(ctx context.Context, speaker *models.Speaker) error {
	if m.CreateSpeakerFunc != nil {
		return m.CreateSpeakerFunc(ctx, speaker)
	}
	return nil
}

func (m *MockStore) UpdateSpeaker(ctx context.Context, speaker *models.Speaker) error {
	if m.UpdateSpeakerFunc != nil {
		return m.UpdateSpeakerFunc(ctx, speaker)
	}
	return nil
}

func (m *MockStore) DeleteSpeaker(ctx context.Context, id string) error {
	if m.DeleteSpeakerFunc != nil {
		return m.DeleteSpeakerFunc(ctx, id)
	}
	return nil
}

func (m *MockStore) GetSessions(ctx context.Context) ([]models.Session, error) {
	if m.GetSessionsFunc != nil {
		return m.GetSessionsFunc(ctx)
	}
	return []models.Session{}, nil
}

func (m *MockStore) CreateSession(ctx context.Context, session *models.Session) error {
	if m.CreateSessionFunc != nil {
		return m.CreateSessionFunc(ctx, session)
	}
	return nil
}

func (m *MockStore) UpdateSession(ctx context.Context, session *models.Session) error {
	if m.UpdateSessionFunc != nil {
		return m.UpdateSessionFunc(ctx, session)
	}
	return nil
}

func (m *MockStore) DeleteSession(ctx context.Context, id string) error {
	if m.DeleteSessionFunc != nil {
		return m.DeleteSessionFunc(ctx, id)
	}
	return nil
}
