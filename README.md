# Pet Adoption (AngularJS + Node + MongoDB + Cloudinary)

Structure: separated frontend/ (AngularJS) and backend/ (Node/Express + MongoDB).

## Quick start (local)

1. Clone or copy project to `pet-adoption/`.

### Backend
2. Open terminal, go to backend:
   ```bash
   cd pet-adoption/backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
   (this installs express, mongoose, multer, cloudinary, streamifier, cors, dotenv)

4. Create `.env` in `backend/` from `.env.example` and fill values (see below).

5. Start the server (development):
   ```bash
   npm run dev
   ```
   or
   ```bash
   node server.js
   ```

### Frontend
6. Open `frontend/index.html` in your browser (if backend runs on `http://localhost:5000` the frontend will call the API).
   - For full CORS support, serve the frontend via a simple static server (npm package `serve`) or open the file directly.

## .env (backend/.env)
Copy `backend/.env.example` -> `backend/.env` and fill:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/petadoption
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Notes
- Image upload feature uses Cloudinary. If you don't want it now, skip putting Cloudinary env vars; the upload route will error until configured.
- I didn't add authentication in this basic starter — you can add JWT auth later and protect create/delete routes.
