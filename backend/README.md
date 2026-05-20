# NetworkGuard Backend API

Monitoring platform untuk jaringan usaha kecil.

## 📋 Requirements

- Node.js >= 18.0.0
- npm >= 9.0.0
- PostgreSQL >= 12

## 🚀 Quick Start

### 1. Setup Environment Variables

```bash
cp .env.example .env
```

Edit `.env` dan sesuaikan konfigurasi:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=networkguard
DB_USER=postgres
DB_PASSWORD=your_password
PORT=3000
NODE_ENV=development
```

### 2. Setup Database

Create database PostgreSQL:

```bash
createdb networkguard
```

Run SQL schema:

```bash
psql networkguard < src/database/schema.sql
```

Or import dari SQL client favorit kamu.

### 3. Install Dependencies

```bash
npm install
```

### 4. Run Development Server

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

### 5. Start Production Server

```bash
npm start
```

## 📡 API Endpoints

### Health Check

- `GET /api/health` - Server health
- `GET /api/health/db` - Database health

### Monitoring Data

- `POST /api/data` - Receive monitoring data from agent
- `GET /api/data/:location_id` - Get monitoring data history
- `GET /api/data/:location_id/status` - Get current status

### Example Data Submission

```bash
curl -X POST http://localhost:3000/api/data \
  -H "Content-Type: application/json" \
  -d '{
    "location_id": 1,
    "is_online": true,
    "download_speed": 50.25,
    "upload_speed": 10.15,
    "ping": 25.5,
    "timestamp": "2026-05-20T14:50:00Z"
  }'
```

## 🗂️ Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js        # Database configuration
│   ├── routes/
│   │   ├── health.js          # Health check routes
│   │   └── data.js            # Monitoring data routes
│   ├── middleware/
│   │   └── errorHandler.js    # Error handling middleware
│   ├── database/
│   │   └── schema.sql         # Database schema
│   ├── utils/                 # Utility functions (TBD)
│   └── index.js               # Main entry point
├── .env.example               # Environment template
├── package.json               # Dependencies
└── README.md                  # This file
```

## 📝 Scripts

- `npm start` - Run production server
- `npm run dev` - Run development server (with nodemon)
- `npm test` - Run tests (TBD)
- `npm run db:migrate` - Run database migrations (TBD)

## 🔧 Development Notes

- Using ES6 modules (type: "module" in package.json)
- Error handling centralized via middleware
- CORS enabled for development (configurable via .env)
- Morgan logging enabled in development mode

## 📚 Next Steps (Phase 1 Roadmap)

- [ ] Setup PostgreSQL connection testing
- [ ] Create user authentication endpoints
- [ ] Implement location management API
- [ ] Add alert notification system
- [ ] Create diagnostics engine
- [ ] Setup SMS alerts via Twilio
- [ ] Add data analytics endpoints
- [ ] Write unit tests
- [ ] Deploy to staging

## 🐛 Troubleshooting

### Database Connection Error

Ensure PostgreSQL is running:
```bash
sudo service postgresql start
```

Test connection:
```bash
psql -U postgres -c "SELECT 1"
```

### Port Already in Use

Change PORT in `.env`:
```
PORT=3001
```

### Node Modules Issue

Clean and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📄 License

MIT
