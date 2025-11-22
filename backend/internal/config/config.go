package config

import (
	"os"
)

type Config struct {
	Port                    string
	FirebaseCredentialsPath string
	FirestoreSubcollectionID string
	AdminPassword           string
}

func Load() *Config {
	return &Config{
		Port:                  getEnv("PORT", "8080"),
		FirebaseCredentialsPath: getEnv("FIREBASE_CREDENTIALS_PATH", ""),
		FirestoreSubcollectionID: getEnv("FIRESTORE_SUBCOLLECTION_ID", "appdirect_ai_workshop"),
		AdminPassword:         getEnv("ADMIN_PASSWORD", "admin123"),
	}
}

func getEnv(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}

