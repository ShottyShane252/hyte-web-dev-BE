# Opettajan Node/express palvelinesimerkki

Esimerkit löytyvät tämän repon eri haaroista (branch).
## 🔐 Authorization Rules

This application uses JWT-based authentication.

### Authentication
- Users must login via `POST /api/auth/login`
- Include a valid JWT token in the `Authorization` header:
