const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let students = [
  { id: 1, name: 'Amit', marks: 85 },
  { id: 2, name: 'Neha', marks: 91 },
  { id: 3, name: 'Vikram', marks: 78 },
];

app.get('/students', (req, res) => {
  res.json(students);
});

app.post('/students', (req, res) => {
  const { name, marks } = req.body;

  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'Name is required' });
  }

  const numericMarks = Number(marks);
  if (Number.isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
    return res.status(400).json({ error: 'Marks must be between 0 and 100' });
  }

  const nextId = students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1;
  const newStudent = {
    id: nextId,
    name: name.trim(),
    marks: numericMarks,
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.get('/students/:id', (req, res) => {
  const studentId = Number(req.params.id);
  const student = students.find((s) => s.id === studentId);

  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }

  res.json(student);
});

app.listen(PORT, () => {
  console.log(`Student manager server listening on http://localhost:${PORT}`);
});

