class StudentController {
    constructor(Student) {
        this.Student = Student;
    }

    async addStudent(req, res) {
        try {
            const student = new this.Student(req.body);
            await student.save();
            res.status(201).json(student);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async updateStudent(req, res) {
        try {
            const student = await this.Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!student) {
                return res.status(404).json({ message: 'Student not found' });
            }
            res.json(student);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async deleteStudent(req, res) {
        try {
            const student = await this.Student.findByIdAndDelete(req.params.id);
            if (!student) {
                return res.status(404).json({ message: 'Student not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async listStudents(req, res) {
        try {
            const students = await this.Student.find();
            res.json(students);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

module.exports = StudentController;