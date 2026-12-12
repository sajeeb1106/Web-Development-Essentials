const studentRows = [...document.querySelectorAll('.student-row')];
const presentCount = document.getElementById('presentCount');
const absentCount = document.getElementById('absentCount');
const totalCount = document.getElementById('totalCount');
const markAllBtn = document.getElementById('markAllBtn');
const checkAttendanceBtn = document.getElementById('checkAttendanceBtn');
const feedback = document.getElementById('feedback');

function updateAttendance() {
  let present = 0;

  studentRows.forEach((row) => {
    const checkbox = row.querySelector('.attendance-toggle');
    const status = row.querySelector('.status');
    const isPresent = checkbox.checked;

    row.classList.toggle('is-present', isPresent);
    status.textContent = isPresent ? 'Present' : 'Absent';
    present += isPresent ? 1 : 0;
  });

  const total = studentRows.length;
  presentCount.textContent = present;
  absentCount.textContent = total - present;
  totalCount.textContent = total;

  markAllBtn.textContent = present === total ? 'Mark Everyone Absent' : 'Mark Everyone Present';
}

studentRows.forEach((row) => {
  row.querySelector('.attendance-toggle').addEventListener('change', () => {
    feedback.textContent = '';
    updateAttendance();
  });
});

markAllBtn.addEventListener('click', () => {
  const everyonePresent = studentRows.every((row) => row.querySelector('.attendance-toggle').checked);
  studentRows.forEach((row) => {
    row.querySelector('.attendance-toggle').checked = !everyonePresent;
  });
  feedback.textContent = '';
  updateAttendance();
});

checkAttendanceBtn.addEventListener('click', () => {
  updateAttendance();
  feedback.textContent = 'Attendance checked successfully!';
});

updateAttendance();
