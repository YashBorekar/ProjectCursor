package database

import (
	"context"

	"time"

	"appdirect-workshop/internal/models"

	"cloud.google.com/go/firestore"
	"google.golang.org/api/iterator"
)

type Store interface {
	// Attendees
	GetAttendeeCount(ctx context.Context) (int64, error)
	CheckEmailExists(ctx context.Context, email string) (bool, error)
	CreateAttendee(ctx context.Context, attendee *models.Attendee) error
	GetAllAttendees(ctx context.Context) ([]models.Attendee, error)
	GetAttendeeStats(ctx context.Context) (*models.AttendeeStats, error)

	// Speakers
	GetSpeakers(ctx context.Context) ([]models.Speaker, error)
	CreateSpeaker(ctx context.Context, speaker *models.Speaker) error
	UpdateSpeaker(ctx context.Context, speaker *models.Speaker) error
	DeleteSpeaker(ctx context.Context, id string) error

	// Sessions
	GetSessions(ctx context.Context) ([]models.Session, error)
	CreateSession(ctx context.Context, session *models.Session) error
	UpdateSession(ctx context.Context, session *models.Session) error
	DeleteSession(ctx context.Context, id string) error
}

// Ensure FirestoreClient implements Store
var _ Store = (*FirestoreClient)(nil)

// Attendees Implementation

func (f *FirestoreClient) GetAttendeeCount(ctx context.Context) (int64, error) {
	iter := f.Collection("attendees").Documents(ctx)
	var count int64 = 0
	for {
		_, err := iter.Next()
		if err == iterator.Done {
			break
		}
		if err != nil {
			return 0, err
		}
		count++
	}
	return count, nil
}

func (f *FirestoreClient) CheckEmailExists(ctx context.Context, email string) (bool, error) {
	iter := f.Collection("attendees").Where("email", "==", email).Documents(ctx)
	for {
		_, err := iter.Next()
		if err == iterator.Done {
			return false, nil
		}
		if err != nil {
			return false, err
		}
		return true, nil
	}
}

func (f *FirestoreClient) CreateAttendee(ctx context.Context, attendee *models.Attendee) error {
	docRef := f.Collection("attendees").NewDoc()
	attendee.ID = docRef.ID
	attendee.RegisteredAt = time.Now()
	_, err := docRef.Set(ctx, attendee)
	return err
}

func (f *FirestoreClient) GetAllAttendees(ctx context.Context) ([]models.Attendee, error) {
	iter := f.Collection("attendees").OrderBy("registeredAt", firestore.Asc).Documents(ctx)
	return models.CollectIterator(iter, func(doc *firestore.DocumentSnapshot) (models.Attendee, error) {
		var attendee models.Attendee
		if err := doc.DataTo(&attendee); err != nil {
			return models.Attendee{}, err
		}
		attendee.ID = doc.Ref.ID
		return attendee, nil
	})
}

func (f *FirestoreClient) GetAttendeeStats(ctx context.Context) (*models.AttendeeStats, error) {
	iter := f.Collection("attendees").Documents(ctx)
	stats := &models.AttendeeStats{
		Total:         0,
		ByDesignation: make(map[string]int64),
	}

	for {
		doc, err := iter.Next()
		if err == iterator.Done {
			break
		}
		if err != nil {
			return nil, err
		}

		var attendee models.Attendee
		if err := doc.DataTo(&attendee); err != nil {
			continue
		}

		stats.Total++
		stats.ByDesignation[attendee.Designation]++
	}
	return stats, nil
}

// Speakers Implementation

func (f *FirestoreClient) GetSpeakers(ctx context.Context) ([]models.Speaker, error) {
	iter := f.Collection("speakers").Documents(ctx)
	return models.CollectIterator(iter, func(doc *firestore.DocumentSnapshot) (models.Speaker, error) {
		var speaker models.Speaker
		if err := doc.DataTo(&speaker); err != nil {
			return models.Speaker{}, err
		}
		speaker.ID = doc.Ref.ID
		return speaker, nil
	})
}

func (f *FirestoreClient) CreateSpeaker(ctx context.Context, speaker *models.Speaker) error {
	docRef := f.Collection("speakers").NewDoc()
	speaker.ID = docRef.ID
	_, err := docRef.Set(ctx, speaker)
	return err
}

func (f *FirestoreClient) UpdateSpeaker(ctx context.Context, speaker *models.Speaker) error {
	docRef := f.Collection("speakers").Doc(speaker.ID)
	_, err := docRef.Set(ctx, speaker)
	return err
}

func (f *FirestoreClient) DeleteSpeaker(ctx context.Context, id string) error {
	_, err := f.Collection("speakers").Doc(id).Delete(ctx)
	return err
}

// Sessions Implementation

func (f *FirestoreClient) GetSessions(ctx context.Context) ([]models.Session, error) {
	sessionsIter := f.Collection("sessions").Documents(ctx)
	
	// Fetch all speakers first for population
	speakers, err := f.GetSpeakers(ctx)
	if err != nil {
		return nil, err
	}
	
	speakersMap := make(map[string]models.Speaker)
	for _, speaker := range speakers {
		speakersMap[speaker.ID] = speaker
	}

	return models.CollectIterator(sessionsIter, func(doc *firestore.DocumentSnapshot) (models.Session, error) {
		var session models.Session
		if err := doc.DataTo(&session); err != nil {
			return models.Session{}, err
		}
		session.ID = doc.Ref.ID

		// Populate speakers
		session.Speakers = []models.Speaker{}
		for _, speakerID := range session.SpeakerIDs {
			if speaker, ok := speakersMap[speakerID]; ok {
				session.Speakers = append(session.Speakers, speaker)
			}
		}

		return session, nil
	})
}

func (f *FirestoreClient) CreateSession(ctx context.Context, session *models.Session) error {
	docRef := f.Collection("sessions").NewDoc()
	session.ID = docRef.ID
	_, err := docRef.Set(ctx, session)
	return err
}

func (f *FirestoreClient) UpdateSession(ctx context.Context, session *models.Session) error {
	docRef := f.Collection("sessions").Doc(session.ID)
	_, err := docRef.Set(ctx, session)
	return err
}

func (f *FirestoreClient) DeleteSession(ctx context.Context, id string) error {
	_, err := f.Collection("sessions").Doc(id).Delete(ctx)
	return err
}
