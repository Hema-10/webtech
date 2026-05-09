## Project: AI Resume Analyzer Dashboard

**Description**: Full-stack application for uploading resumes, analyzing them with AI (Claude API), and viewing detailed analysis results in a dashboard.

**Stack**: 
- Frontend: React + Vite + TailwindCSS
- Backend: Node.js + Express
- Database: MongoDB
- AI: Claude API
- Storage: Multer for file uploads

### Development Guidelines
- Backend runs on port 5000
- Frontend runs on port 3000
- All API endpoints prefixed with `/api/v1`
- Resume files stored in `backend/uploads` directory
- Environment variables required: `CLAUDE_API_KEY`, `MONGODB_URI`

### Getting Started
1. Install dependencies: `npm install` in both backend and frontend folders
2. Configure .env in backend folder with MongoDB URI and Claude API key
3. Start backend: `cd backend && npm run dev`
4. Start frontend: `cd frontend && npm run dev`
5. Open http://localhost:3000 in your browser
