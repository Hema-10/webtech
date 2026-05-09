import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// In-memory store for demo
let resumes = [];
let nextId = 1;

const dbFile = path.join(__dirname, '../../data.json');

// Load data from file if it exists
function loadData() {
  try {
    if (fs.existsSync(dbFile)) {
      const data = fs.readFileSync(dbFile, 'utf8');
      resumes = JSON.parse(data).resumes || [];
      nextId = (Math.max(...resumes.map(r => parseInt(r._id) || 0), 0) + 1);
    }
  } catch (error) {
    console.log('Starting with empty database');
    resumes = [];
    nextId = 1;
  }
}

// Save data to file
function saveData() {
  try {
    const dir = path.dirname(dbFile);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dbFile, JSON.stringify({ resumes }, null, 2));
  } catch (error) {
    console.error('Error saving data:', error);
  }
}

// Initialize
loadData();

export const db = {
  // Resume operations
  async createResume(data) {
    const resume = {
      _id: String(nextId++),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    resumes.push(resume);
    saveData();
    return resume;
  },

  async findResumeById(id) {
    return resumes.find(r => r._id === String(id));
  },

  async findAllResumes() {
    return resumes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  async updateResume(id, data) {
    const resume = resumes.find(r => r._id === String(id));
    if (!resume) return null;
    
    const updated = {
      ...resume,
      ...data,
      updatedAt: new Date()
    };
    
    const index = resumes.indexOf(resume);
    resumes[index] = updated;
    saveData();
    return updated;
  },

  async deleteResume(id) {
    const index = resumes.findIndex(r => r._id === String(id));
    if (index === -1) return null;
    
    const deleted = resumes[index];
    resumes.splice(index, 1);
    saveData();
    return deleted;
  }
};
