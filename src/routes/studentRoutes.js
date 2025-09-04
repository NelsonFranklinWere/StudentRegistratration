const express = require('express');
const StudentController = require('../controllers/studentController');

const router = express.Router();
const studentController = new StudentController();

router.post('/students', studentController.addStudent.bind(studentController));
router.put('/students/:id', studentController.updateStudent.bind(studentController));
router.delete('/students/:id', studentController.deleteStudent.bind(studentController));
router.get('/students', studentController.listStudents.bind(studentController));

module.exports = router;