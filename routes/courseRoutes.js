const express = require('express');
const router = express.Router();
const {
  getAllCourses,
  addCourse,
  updateCourse,
  deleteCourse
} = require('../services/courseService');

// GET semua course
router.get('/', async (req, res) => {
  try {
    const courses = await getAllCourses();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST tambah course
router.post('/', async (req, res) => {
  const { title, description, instructor, instructor_avatar, course_image, price } = req.body;

  // Validasi minimal
  if (!title) {
    return res.status(400).json({ message: "Title wajib diisi" });
  }
  if (!description) {
    return res.status(400).json({ message: "Description wajib diisi" });
  }

  try {
    const result = await addCourse({ title, description, instructor, instructor_avatar, course_image, price });
    res.status(201).json({ message: "Course berhasil dibuat", id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update course
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, description, instructor, instructor_avatar, course_image, price } = req.body;

  if (!title && !description && !instructor && !instructor_avatar && !course_image && !price) {
    return res.status(400).json({ message: "Minimal satu field harus diisi untuk update" });
  }

  try {
    const result = await updateCourse(id, { title, description, instructor, instructor_avatar, course_image, price });
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE course
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await deleteCourse(id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
