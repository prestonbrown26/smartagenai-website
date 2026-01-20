## smartagenai-website Monorepo

Minimal MVP monorepo with a Django REST backend and a Next.js frontend.

### Prerequisites
- Python 3.11+
- Node 18+
- Docker (for local Postgres)

### Local setup

1) Start Postgres

```
docker compose up -d
```

2) Backend

```
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

3) Frontend

```
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

### Notes
- Admin-only endpoints require a staff user.
- Use the invite endpoint to create staff users after the first admin is created.

### Key API endpoints
- `GET /api/health/`
- `POST /api/auth/token/` (staff-only login)
- `POST /api/invites/` (create invite)
- `POST /api/invites/accept/` (accept invite)
- `POST /api/webhooks/retell/` (call logs)
- `GET /api/call-logs/` (staff list)
- `GET /api/kb/` / `POST /api/kb/` (staff CRUD)
- `GET /api/kb/search/?q=...` (staff search)
- `POST /api/contact/` (public contact form)

### Render deployment
1) Create a new Render Blueprint and connect this repo.
2) Set `DJANGO_SECRET_KEY`, `RESEND_API_KEY`, and any production env vars.
3) Update `NEXT_PUBLIC_API_URL` on the frontend service to your backend URL.
4) Add a custom domain and point DNS:
   - `smartagen.ai` → Render frontend service
   - `api.smartagen.ai` → Render backend service (optional)
5) Update `PRODUCTION_FRONTEND_ORIGIN` and `ALLOWED_HOSTS` to include your domains.
