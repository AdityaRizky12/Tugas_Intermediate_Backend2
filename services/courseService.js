const db = require('../config/db');

// GET semua course
const getAllCourses = async () => {
  const [rows] = await db.query('SELECT * FROM course');
  return rows;
};

// GET course by id
const getCourseById = async (id) => {
  const [rows] = await db.query('SELECT * FROM course WHERE id = ?', [id]);
  return rows[0];
};

// INSERT course
const addCourse = async (data) => {
  const { title, description, instructor, instructor_avatar, course_image, price } = data;

  if (!title) {
    throw new Error("Title wajib diisi");
  }

  const cleanData = { title, description, instructor, instructor_avatar, course_image, price };
  await db.query('INSERT INTO course SET ?', [cleanData]);

  return { message: 'Course berhasil ditambahkan' };
};

// UPDATE course
const updateCourse = async (id, data) => {
  const cleanData = {};
  const fields = ['title', 'description', 'instructor', 'instructor_avatar', 'course_image', 'price'];

  fields.forEach(field => {
    if (data[field] !== undefined) cleanData[field] = data[field];
  });

  if (Object.keys(cleanData).length === 0) {
    throw new Error("Tidak ada field untuk diupdate");
  }

  await db.query('UPDATE course SET ? WHERE id = ?', [cleanData, id]);
  return { message: 'Course berhasil diupdate' };
};

// DELETE course
const deleteCourse = async (id) => {
  await db.query('DELETE FROM course WHERE id = ?', [id]);
  return { message: 'Course berhasil dihapus' };
};

module.exports = { getAllCourses, getCourseById, addCourse, updateCourse, deleteCourse };
