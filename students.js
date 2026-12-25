
document.addEventListener("DOMContentLoaded", function () {

    // Load saved students
    let students = JSON.parse(
        localStorage.getItem("smartCampusStudents")
    );

    // Default student records
    if (!students) {
        students = [
            { id: 1, name: "Ali Ahmed", department: "Computer Science", semester: "3rd" },
            { id: 2, name: "Sara Khan", department: "Artificial Intelligence", semester: "2nd" },
            { id: 3, name: "Usman Malik", department: "Software Engineering", semester: "4th" }
        ];

        localStorage.setItem(
            "smartCampusStudents",
            JSON.stringify(students)
        );
    }

    const main = document.querySelector(".main-content");
    const links = document.querySelectorAll(".sidebar nav a");

    // Show Student Management page
    function showStudents() {

        main.innerHTML = `
            <section class="students-section">

                <h1>Students Management</h1>
                <p>Manage and organize student records.</p>

                <div class="student-controls">

                    <input type="text"
                        id="searchStudent"
                        placeholder="Search students...">

                    <button id="addStudentBtn">
                        + Add Student
                    </button>

                </div>

                <div id="studentForm" style="display:none;">

                    <h3>Add New Student</h3>

                    <input id="studentName"
                        placeholder="Student Name">

                    <input id="studentDepartment"
                        placeholder="Department">

                    <input id="studentSemester"
                        placeholder="Semester">

                    <button id="saveStudentBtn">
                        Save Student
                    </button>

                </div>

                <h2>Student Records</h2>

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Department</th>
                            <th>Semester</th>
                        </tr>
                    </thead>

                    <tbody id="studentTable"></tbody>

                </table>

            </section>
        `;

        const table = document.getElementById("studentTable");

        // Display student records
        function renderStudents(list) {

            table.innerHTML = "";

            list.forEach(student => {

                const row = document.createElement("tr");

                [
                    student.id,
                    student.name,
                    student.department,
                    student.semester
                ].forEach(value => {

                    const cell = document.createElement("td");

                    cell.textContent = value;

                    row.appendChild(cell);

                });

                table.appendChild(row);

            });
        }

        renderStudents(students);

        // Open Add Student form
        document.getElementById("addStudentBtn")
            .addEventListener("click", function () {

                document.getElementById("studentForm")
                    .style.display = "block";

            });

        // Save new student
        document.getElementById("saveStudentBtn")
            .addEventListener("click", function () {

                const name = document.getElementById("studentName").value.trim();

                const department = document.getElementById("studentDepartment").value.trim();

                const semester = document.getElementById("studentSemester").value.trim();

                if (!name || !department || !semester) {

                    alert("Please fill all fields!");

                    return;
                }

                const newStudent = {

                    id: students.length
                        ? Math.max(...students.map(student => student.id)) + 1
                        : 1,

                    name: name,
                    department: department,
                    semester: semester

                };

                students.push(newStudent);

                localStorage.setItem(
                    "smartCampusStudents",
                    JSON.stringify(students)
                );

                renderStudents(students);

                document.getElementById("studentName").value = "";
                document.getElementById("studentDepartment").value = "";
                document.getElementById("studentSemester").value = "";

                document.getElementById("studentForm")
                    .style.display = "none";

            });

        // Search students
        document.getElementById("searchStudent")
            .addEventListener("input", function () {

                const query = this.value.toLowerCase();

                const filtered = students.filter(student =>

                    student.name.toLowerCase().includes(query) ||

                    student.department.toLowerCase().includes(query)

                );

                renderStudents(filtered);

            });

    }

    // Sidebar navigation
    links.forEach(link => {

        if (
            link.textContent.trim().toLowerCase().includes("students")
        ) {

            link.addEventListener("click", function (event) {

                event.preventDefault();

                showStudents();

            });

        }

    });

});
