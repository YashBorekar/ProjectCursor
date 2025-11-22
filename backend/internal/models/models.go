package models

import (
	"time"

	"cloud.google.com/go/firestore"
	"google.golang.org/api/iterator"
)

type Attendee struct {
	ID          string    `json:"id" firestore:"id"`
	Name        string    `json:"name" firestore:"name"`
	Email       string    `json:"email" firestore:"email"`
	Designation string    `json:"designation" firestore:"designation"`
	RegisteredAt time.Time `json:"registeredAt" firestore:"registeredAt"`
}

type Speaker struct {
	ID          string `json:"id" firestore:"id"`
	Name        string `json:"name" firestore:"name"`
	Title       string `json:"title" firestore:"title"`
	Bio         string `json:"bio" firestore:"bio"`
	ImageURL    string `json:"imageUrl,omitempty" firestore:"imageUrl,omitempty"`
}

type Session struct {
	ID          string   `json:"id" firestore:"id"`
	Title       string   `json:"title" firestore:"title"`
	Description string   `json:"description" firestore:"description"`
	Time        string   `json:"time" firestore:"time"`
	SpeakerIDs  []string `json:"speakerIds" firestore:"speakerIds"`
	Speakers    []Speaker `json:"speakers,omitempty"`
}

type AttendeeStats struct {
	Total        int64             `json:"total"`
	ByDesignation map[string]int64 `json:"byDesignation"`
}

type RegisterRequest struct {
	Name        string `json:"name" binding:"required"`
	Email       string `json:"email" binding:"required,email"`
	Designation string `json:"designation" binding:"required"`
}

// Helper function to handle Firestore iterator
func CollectIterator[T any](iter *firestore.DocumentIterator, mapper func(doc *firestore.DocumentSnapshot) (T, error)) ([]T, error) {
	results := []T{}
	for {
		doc, err := iter.Next()
		if err == iterator.Done {
			break
		}
		if err != nil {
			return nil, err
		}
		
		item, err := mapper(doc)
		if err != nil {
			return nil, err
		}
		results = append(results, item)
	}
	return results, nil
}

