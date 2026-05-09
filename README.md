# AI Resume Analyzer Dashboard

A full-stack application for uploading resumes, analyzing them with AI (Claude API), and viewing detailed analysis results in a dashboard.

## Features

- **Resume Upload**: Drag-and-drop or click to upload resume files (PDF, DOCX, TXT)
- **AI Analysis**: Automatic resume analysis using Claude API
- **Detailed Dashboard**: View comprehensive analysis results including:
  - Resume score and summary
  - Identified skills and experience
  - Strengths and areas for improvement
  - Personalized recommendations
- **Resume Management**: View, delete, and manage multiple resumes

## Technology Stack

### Backend
- Node.js + Express
- MongoDB for data storage
- Multer for file uploads
- Anthropic Claude API for AI analysis

### Frontend
- React with Vite
- TailwindCSS for styling
- Axios for API calls

## Project Structure

```
ra/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   ├── uploads/
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (local or MongoDB Atlas)
- Claude API key from Anthropic

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your credentials:
```
MONGODB_URI=mongodb://localhost:27017/resume-analyzer
CLAUDE_API_KEY=your-api-key-here
PORT=5000
NODE_ENV=development
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. In a new terminal, navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

All endpoints are prefixed with `/api/v1`

- `POST /resumes/upload` - Upload a resume for analysis
- `GET /resumes` - Get all resumes
- `GET /resumes/:id` - Get a specific resume with its analysis
- `DELETE /resumes/:id` - Delete a resume

## Environment Variables

### Backend (.env)
- `MONGODB_URI` - MongoDB connection string
- `CLAUDE_API_KEY` - Anthropic Claude API key
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

## Development

### Running Both Frontend and Backend

1. Start MongoDB (if running locally)
2. Open two terminals:
   - Terminal 1: `cd backend && npm run dev`
   - Terminal 2: `cd frontend && npm run dev`

3. Open `http://localhost:3000` in your browser

### Building for Production

Backend:
```bash
cd backend
npm start
```

Frontend:
```bash
cd frontend
npm run build
npm run preview
```

## Supported Resume Formats

- PDF (.pdf)
- Microsoft Word (.docx)
- Plain Text (.txt)
- Maximum file size: 10MB

## Features Coming Soon

- Resume templates
- Multiple resume comparison
- Interview preparation tips
- Job market insights
- Resume version history

## License

ISC

## Support

For issues or questions, please open an issue in the repository.
