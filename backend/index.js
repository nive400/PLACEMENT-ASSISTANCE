const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const fs = require('fs');
const uploadDir = 'uploads/';
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

const upload = multer({ dest: uploadDir });

app.get('/', (req, res) => {
  res.send('AI-Based Placement Readiness API is running.');
});

// Mock Auth
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  res.json({ message: 'Login successful', user: { email, name: 'Sample User' } });
});

app.post('/api/signup', (req, res) => {
  const { name, email, password } = req.body;
  res.json({ message: 'User created successfully', user: { name, email } });
});

// Syllabus Analysis
app.post('/api/analyze-syllabus', upload.single('syllabus'), (req, res) => {
  /* 
     REAL IMPLEMENTATION:
     1. Use NLP (e.g., PDF-parse or Tesseract) to extract text from file.
     2. Send text to LLM API (OpenAI/Anthropic) with a prompt to identify syllabus topics.
     3. Cross-reference with standard curriculum databases.
  */
  const mockTopics = [
    { name: 'Data Structures', score: 65 },
    { name: 'Algorithms', score: 40 },
    { name: 'Operating Systems', score: 80 },
    { name: 'Computer Networks', score: 55 },
    { name: 'Database Management', score: 70 }
  ];
  res.json({
    message: 'Syllabus analyzed successfully',
    topics: mockTopics
  });
});

// JD Analysis
app.post('/api/analyze-jd', (req, res) => {
  /* 
     REAL IMPLEMENTATION:
     1. Use LLM to extract keywords and required skills from jdText.
     2. Compare extracted skills against user's profile and syllabus topics.
     3. Calculate gap using a Skill Gap Prediction Engine.
  */
  const { jdText } = req.body;
  const mockSkills = [
    { skill: 'React', required: true, match: true },
    { skill: 'Node.js', required: true, match: true },
    { skill: 'SQL Optimization', required: true, match: false },
    { skill: 'OOPS Fundamentals', required: true, match: false },
    { skill: 'Cloud Deployment', required: false, match: false }
  ];
  res.json({
    message: 'Job description analyzed',
    skills: mockSkills,
    matchPercentage: 60
  });
});

// Readiness Score & Recommendations
app.get('/api/readiness-score', (req, res) => {
  /* 
     REAL IMPLEMENTATION:
     1. Pull data from database (User profile, performance data).
     2. Use Recommendation Engine logic to find modules addressing weakAreas.
     3. Generate improvement roadmap dynamically.
  */
  res.json({
    overallScore: 72,
    role: 'Full Stack Developer',
    weakAreas: ['SQL Optimization', 'OOPS Fundamentals'],
    recommendations: [
      { title: 'Advanced SQL Masterclass', provider: 'Udemy', type: 'Course' },
      { title: 'OOPS in Java/C++', provider: 'GeeksforGeeks', type: 'Tutorial' },
      { title: 'System Design Basics', provider: 'YouTube', type: 'Video' }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
