package database

import (
	"context"
	"fmt"
	"log"

	"appdirect-workshop/internal/config"

	"cloud.google.com/go/firestore"
	firebase "firebase.google.com/go/v4"
	"firebase.google.com/go/v4/auth"
	"google.golang.org/api/option"
)

type FirestoreClient struct {
	Client       *firestore.Client
	Auth         *auth.Client
	Ctx          context.Context
	CollectionID string
}

func NewFirestoreClient(ctx context.Context, cfg *config.Config) (*FirestoreClient, error) {
	var opts []option.ClientOption
	if cfg.FirebaseCredentialsPath != "" {
		opts = append(opts, option.WithCredentialsFile(cfg.FirebaseCredentialsPath))
	}
	
	app, err := firebase.NewApp(ctx, nil, opts...)
	if err != nil {
		return nil, fmt.Errorf("error initializing app: %v", err)
	}

	client, err := app.Firestore(ctx)
	if err != nil {
		return nil, fmt.Errorf("error initializing Firestore: %v", err)
	}

	authClient, err := app.Auth(ctx)
	if err != nil {
		log.Printf("Warning: Failed to initialize Auth client: %v", err)
	}

	return &FirestoreClient{
		Client:       client,
		Auth:         authClient,
		Ctx:          ctx,
		CollectionID: cfg.FirestoreSubcollectionID,
	}, nil
}

func (f *FirestoreClient) Close() error {
	return f.Client.Close()
}

// Get collection reference within the subcollection
// Structure: events -> {CollectionID} (document) -> {name} (subcollection)
// The CollectionID from environment variable becomes a document ID
// and attendees, speakers, sessions become subcollections under that document
func (f *FirestoreClient) Collection(name string) *firestore.CollectionRef {
	// Main collection: "events", Document ID: {CollectionID}, Subcollection: {name}
	return f.Client.Collection("events").Doc(f.CollectionID).Collection(name)
}

// Get main collection reference (the events collection)
func (f *FirestoreClient) MainCollection() *firestore.CollectionRef {
	return f.Client.Collection("events")
}

