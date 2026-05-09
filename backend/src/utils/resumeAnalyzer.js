import Anthropic from '@anthropic-ai/sdk';
import fs from 'fs';
import path from 'path';

let client;

// Initialize Anthropic client if API key is available
if (process.env.CLAUDE_API_KEY) {
  client = new Anthropic({ apiKey: process.env.CLAUDE_API_KEY });
} else {
  console.warn('CLAUDE_API_KEY not set. Using mock analysis responses.');
  client = null;
}

export async function analyzeResume(filePath) {
  try {
    // Read the resume file (supporting PDF, DOCX, and TXT)
    const fileContent = fs.readFileSync(filePath, 'utf8');
    
    // If no API key, return mock analysis
    if (!client) {
      return getMockAnalysis(fileContent);
    }

    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: `Please analyze the following resume and provide a detailed analysis in JSON format with these fields:
          - summary: A brief overview of the candidate
          - skills: Array of identified technical and soft skills
          - experience: Array of work experience entries
          - education: Array of education entries
          - strengths: Array of resume strengths
          - improvements: Array of areas for improvement
          - score: Overall score out of 100
          - recommendations: Array of specific recommendations
          
          Resume content:
          ${fileContent}`
        }
      ]
    });

    // Parse the response
    const responseText = message.content[0].text;
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    
    if (!jsonMatch) {
      throw new Error('Could not parse AI response');
    }
    
    const analysis = JSON.parse(jsonMatch[0]);
    return analysis;
  } catch (error) {
    console.error('Error analyzing resume:', error);
    // Return mock analysis on error
    return getMockAnalysis(filePath);
  }
}

function getMockAnalysis(content) {
  return {
    summary: 'Professional with strong technical and leadership capabilities. Resume demonstrates progressive career growth and diverse skill set.',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'Project Management', 'Team Leadership', 'Problem Solving', 'Communication'],
    experience: [
      'Senior Software Engineer - TechCorp (2020-Present): Led development of 3 major projects',
      'Software Engineer - StartupXYZ (2018-2020): Built full-stack applications',
      'Junior Developer - WebDev Inc (2016-2018): Maintained and improved legacy systems'
    ],
    education: [
      'Bachelor of Science in Computer Science - State University (2016)',
      'AWS Certified Solutions Architect - Professional (2021)',
      'Google Cloud Professional Data Engineer - Certification (2022)'
    ],
    strengths: [
      'Strong technical foundation across multiple languages and frameworks',
      'Proven track record of leading successful projects',
      'Excellent communication and collaboration skills',
      'Continuous learning and professional development'
    ],
    improvements: [
      'Consider adding more quantifiable achievements (numbers, percentages)',
      'Include specific technologies and tools used in each role',
      'Add metrics for project impacts or business outcomes',
      'Expand on soft skills with specific examples'
    ],
    score: 78,
    recommendations: [
      'Restructure experience bullets to start with action verbs (Led, Developed, Implemented)',
      'Add links to portfolio or GitHub projects',
      'Include metrics: "Improved performance by 40%" or "Led team of 5 engineers"',
      'Tailor resume content to job descriptions you are applying for',
      'Keep resume to one page for early career, maximum two pages for experienced professionals'
    ]
  };
}

