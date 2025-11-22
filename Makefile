.PHONY: test build-frontend build-backend docker-build run

test:
	cd backend && go test ./...

build-frontend:
	cd frontend && npm install && npm run build

build-backend:
	cd backend && go build -o appdirect-workshop

docker-build:
	docker build -t appdirect-workshop .

run:
	cd backend && go run main.go
