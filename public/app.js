const studentsList = document.getElementById('students-list');
const refreshBtn = document.getElementById('refresh-btn');
const addStudentForm = document.getElementById('add-student-form');
const findStudentForm = document.getElementById('find-student-form');
const createStatus = document.getElementById('create-status');
const searchResult = document.getElementById('search-result');

const renderStudents = (students) => {
  if (!students.length) {
    studentsList.innerHTML = '<p>No students yet. Add the first record!</p>';
    return;
  }

  studentsList.innerHTML = students
    .map(
      (student) => `
        <article class="student-card">
          <div>
            <small>ID #${student.id}</small>
            <strong>${student.name}</strong>
          </div>
          <span class="badge">${student.marks} marks</span>
        </article>
      `,
    )
    .join('');
};

const handleError = async (response) => {
  const data = await response.json().catch(() => ({}));
  throw new Error(data.error || 'Something went wrong');
};

const fetchStudents = async () => {
  try {
    const response = await fetch('/students');
    if (!response.ok) {
      await handleError(response);
    }
    const data = await response.json();
    renderStudents(data);
  } catch (error) {
    studentsList.innerHTML = `<p class="status error">${error.message}</p>`;
  }
};

refreshBtn.addEventListener('click', fetchStudents);

addStudentForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  createStatus.textContent = '';
  createStatus.className = 'status';

  const formData = new FormData(addStudentForm);
  const payload = {
    name: formData.get('name'),
    marks: Number(formData.get('marks')),
  };

  try {
    const response = await fetch('/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      await handleError(response);
    }

    const newStudent = await response.json();
    createStatus.textContent = `Added ${newStudent.name} (ID #${newStudent.id})`;
    createStatus.classList.add('success');
    addStudentForm.reset();
    fetchStudents();
  } catch (error) {
    createStatus.textContent = error.message;
    createStatus.classList.add('error');
  }
});

findStudentForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  searchResult.textContent = 'Searching...';

  const formData = new FormData(findStudentForm);
  const id = formData.get('id');

  try {
    const response = await fetch(`/students/${id}`);
    if (!response.ok) {
      await handleError(response);
    }
    const student = await response.json();
    searchResult.innerHTML = `
      <strong>${student.name}</strong><br />
      <span>ID #${student.id}</span> · <span>${student.marks} marks</span>
    `;
  } catch (error) {
    searchResult.innerHTML = `<span class="status error">${error.message}</span>`;
  }
});

fetchStudents();

