package handlers

import (
	"appdirect-workshop/internal/config"
	"appdirect-workshop/internal/database"
)

type Handler struct {
	db  database.Store
	cfg *config.Config
}

func New(db database.Store, cfg *config.Config) *Handler {
	return &Handler{
		db:  db,
		cfg: cfg,
	}
}

