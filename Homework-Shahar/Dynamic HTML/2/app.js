const students = [];

function addStudent(event) {
	event.preventDefault();

	const studentName = document.getElementById("student-name").value;
	const studentLastName = document.getElementById("student-lastName").value;
	const grade = parseFloat(document.getElementById("grade").value);

	if (!studentName || !studentLastName || isNaN(grade)) {
		alert("Please fill in all fields correctly.");
		return;
	}

	const studentList = document.getElementById("average-student-list");
	const averageGrade = document.getElementById("average-grade");

	students.push({ name: studentName, lastName: studentLastName, grade: grade });
	studentList.innerHTML += `<li>${studentName} ${studentLastName} - ${grade}</li>`;

	const total = students.reduce((sum, student) => sum + student.grade, 0);
	const average = students.length ? (total / students.length).toFixed(2) : 0;
	averageGrade.textContent = `Average Grade: ${average}`;
}

function calculateAverage() {
	if (students.length === 0) {
		return false;
	}

	const allGradesSum = students.reduce((sum, student) => sum + student.grade, 0);

	return Math.floor(allGradesSum / students.length);
}
