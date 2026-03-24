# Express Backend — Render Ready 🚀

A beginner-friendly Node.js + Express REST API with MongoDB Atlas integration, file upload support, and one-click Render deployment.

---

## 📁 Project Structure

```
express-backend/
├── config/
│   └── db.js              # MongoDB connection
├── models/
│   └── Item.js            # Mongoose Item schema
├── routes/
│   ├── testRoutes.js      # GET & POST /api/test
│   ├── itemRoutes.js      # CRUD for /api/items
│   └── uploadRoutes.js    # File upload /api/upload
├── .env.example           # Environment variable template
├── .gitignore
├── package.json
└── server.js              # Main entry point
```

---

## ⚡ Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env and add your MongoDB Atlas URI

# 3. Start the server
npm start

# Or use nodemon for auto-reload during development
npm run dev
```

---

## 🌍 API Endpoints

### Root
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Health check — confirms server is running |

### Test Routes
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/test` | Returns status + current timestamp |
| POST | `/api/test` | Echoes back the JSON body you send |

### Item Routes (MongoDB)
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/items` | Create a new item `{ "name": "My Item" }` |
| GET | `/api/items` | Get all items |

### Upload Route (Bonus)
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/upload` | Upload a file via `multipart/form-data` (key: `file`) |

---

## 🧪 Example Requests

**POST /api/test**
```bash
curl -X POST http://localhost:3000/api/test \
  -H "Content-Type: application/json" \
  -d '{"hello": "world"}'
```

**POST /api/items**
```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name": "My First Item"}'
```

**POST /api/upload**
```bash
curl -X POST http://localhost:3000/api/upload \
  -F "file=@/path/to/your/file.png"
```

---

## ☁️ Deploy to Render

1. Push this project to a GitHub repository.
2. Go to [https://render.com](https://render.com) → **New → Web Service**.
3. Connect your GitHub repo.
4. Set the following:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** `Node`
5. Under **Environment Variables**, add:
   - `MONGO_URI` → your MongoDB Atlas connection string
   - *(Render sets `PORT` automatically — do not set it manually)*
6. Click **Deploy**.

> 💡 Render's free tier spins down after inactivity. The first request after sleep may take ~30 seconds.

---

## 🔐 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (Render sets automatically; defaults to 3000 locally) |
| `MONGO_URI` | Yes | MongoDB Atlas connection string |
# express-backend
