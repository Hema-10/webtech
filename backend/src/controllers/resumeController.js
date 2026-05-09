import { db } from '../utils/mockDb.js';
import { analyzeResume } from '../utils/resumeAnalyzer.js';

export async function uploadResume(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Create resume document
    const resume = await db.createResume({
      filename: req.file.filename,
      filepath: req.file.path,
      originalName: req.file.originalname,
      fileSize: req.file.size,
      status: 'pending'
    });

    // Start analysis in background
    analyzeResumeAsync(resume._id);

    res.status(201).json({
      id: resume._id,
      message: 'Resume uploaded successfully',
      status: 'pending'
    });
  } catch (error) {
    console.error('Error uploading resume:', error);
    res.status(500).json({ error: 'Failed to upload resume' });
  }
}

async function analyzeResumeAsync(resumeId) {
  try {
    let resume = await db.findResumeById(resumeId);
    await db.updateResume(resumeId, { status: 'analyzing' });

    const analysis = await analyzeResume(resume.filepath);
    
    await db.updateResume(resumeId, {
      analysis: analysis,
      status: 'completed'
    });
  } catch (error) {
    console.error('Error analyzing resume:', error);
    await db.updateResume(resumeId, {
      status: 'failed',
      error: error.message
    });
  }
}

export async function getResumes(req, res) {
  try {
    const resumes = await db.findAllResumes();
    res.json(resumes);
  } catch (error) {
    console.error('Error fetching resumes:', error);
    res.status(500).json({ error: 'Failed to fetch resumes' });
  }
}

export async function getResume(req, res) {
  try {
    const resume = await db.findResumeById(req.params.id);
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }
    res.json(resume);
  } catch (error) {
    console.error('Error fetching resume:', error);
    res.status(500).json({ error: 'Failed to fetch resume' });
  }
}

export async function deleteResume(req, res) {
  try {
    const resume = await db.deleteResume(req.params.id);
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }
    res.json({ message: 'Resume deleted successfully' });
  } catch (error) {
    console.error('Error deleting resume:', error);
    res.status(500).json({ error: 'Failed to delete resume' });
  }
}
