const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 8000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve static files from root

// Set up Multer for handling file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const pdfDir = path.join(__dirname, 'pdfs');
    if (!fs.existsSync(pdfDir)) {
      fs.mkdirSync(pdfDir);
    }
    cb(null, pdfDir);
  },
  filename: (req, file, cb) => {
    // We expect the client to send the desired filename
    cb(null, req.body.filename || file.originalname);
  }
});
const upload = multer({ storage });

// API to get syllabus data with actual local file availability
app.get('/api/syllabus', (req, res) => {
  try {
    const rawData = fs.readFileSync(path.join(__dirname, 'syllabus.json'));
    const dbData = JSON.parse(rawData);
    const pdfDir = path.join(__dirname, 'pdfs');
    
    // Check which files actually exist in the pdfs folder
    const checkFile = (filename) => {
      const exists = fs.existsSync(path.join(pdfDir, filename));
      return exists ? `./pdfs/${filename}` : null;
    };

    // Update days with dynamic pdfUrl
    const updatedDays = dbData.days.map(item => ({
      ...item,
      pdfUrl: checkFile(item.filename) || "REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK"
    }));

    // Update syllabus PDFs with dynamic pdfUrl based on existence
    const updatedSyllabusPdfs = dbData.syllabus_pdfs.map(item => ({
      ...item,
      // For main syllabus we might just point directly or check existence
      pdfUrl: checkFile(item.filename) || "REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK"
    }));

    res.json({
      days: updatedDays,
      syllabus_pdfs: updatedSyllabusPdfs
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to read syllabus data.' });
  }
});

// API for teachers to upload a PDF directly
app.post('/api/upload', upload.single('pdfFile'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  res.json({ success: true, message: 'File uploaded successfully!', filename: req.file.filename });
});

app.listen(PORT, () => {
  console.log(`Backend Server running at http://localhost:${PORT}`);
  console.log(`Admin Portal: http://localhost:${PORT}/admin.html`);
});
