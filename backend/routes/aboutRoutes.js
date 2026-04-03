const express = require('express');
const router = express.Router();

// GET /api/about - Student information
router.get('/about', (req, res) => {
  res.json({
    student: {
      fullName: 'Nguyễn Thanh Hoài',
      studentId: '2251220051',
      class: '22CT1'
    },
    application: {
      name: process.env.APP_NAME || 'BookShelf',
      description: 'Ứng dụng Quản lý Sách cá nhân - Personal Book Collection Manager',
      version: '1.0.0',
      technologies: {
        frontend: 'React (Vite)',
        backend: 'Node.js + Express',
        database: 'MongoDB'
      }
    }
  });
});

module.exports = router;
