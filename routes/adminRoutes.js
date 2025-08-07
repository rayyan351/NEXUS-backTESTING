const express = require('express');
const router = express.Router();
const { registerAdmin, loginAdmin } = require('../controllers/adminController');
const verifyToken = require('../middleware/verifyAdminToken');
const Contact = require('../models/Contact'); // assuming this already exists

// Register
router.post('/register', registerAdmin);

// Login
router.post('/login', loginAdmin);

// View all contact submissions (protected)
router.get('/submissions', verifyToken, async (req, res) => {
  try {
    const submissions = await Contact.find().sort({ createdAt: -1 });
    res.json(submissions);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

router.delete('/submissions/:id', verifyToken, async (req, res) => {
  try {
    const deleted = await Contact.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ msg: 'Submission not found' });
    res.json({ msg: 'Submission deleted successfully' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});


module.exports = router;
