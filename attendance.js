
document.addEventListener("DOMContentLoaded", function () {

    let attendance = [
        { id: 1, name: "Ali Ahmed", status: "Present" },
        { id: 2, name: "Sara Khan", status: "Present" },
        { id: 3, name: "Usman Malik", status: "Absent" },
        { id: 4, name: "Maham Saqib", status: "Present" }
    ];

    const main = document.querySelector(".main-content");
    const links = document.querySelectorAll(".sidebar nav a");

    function showAttendance() {

        main.innerHTML = `
            <section class="students-section">

                <h1>Attendance Management</h1>
                <p>Manage and track student attendance.</p>

                <div class="student-controls">
                    <input type="text"
                        id="searchAttendance"
                        placeholder="Search student...">
                </div>

                <h2>Attendance Records</h2>

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Student Name</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody id="attendanceTable"></tbody>
                </table>

                <h3 id="attendanceSummary"></h3>

            </section>
        `;

        const table = document.getElementById("attendanceTable");

        function renderAttendance(list) {

            table.innerHTML = "";

            list.forEach(student => {

                const row = document.createElement("tr");

                [student.id, student.name, student.status]
                    .forEach(value => {
                        const cell = document.createElement("td");
                        cell.textContent = value;
                        row.appendChild(cell);
                    });

                const actionCell = document.createElement("td");
                const button = document.createElement("button");

                button.textContent =
                    student.status === "Present"
                    ? "Mark Absent"
                    : "Mark Present";

                button.addEventListener("click", function () {

                    student.status =
                        student.status === "Present"
                        ? "Absent"
                        : "Present";

                    renderAttendance(attendance);
                });

                actionCell.appendChild(button);
                row.appendChild(actionCell);

                table.appendChild(row);
            });

            const present = attendance.filter(
                student => student.status === "Present"
            ).length;

            const percentage =
                (present / attendance.length) * 100;

            document.getElementById("attendanceSummary")
                .textContent =
                `Present: ${present} | Absent: ${attendance.length - present} | Attendance: ${percentage.toFixed(1)}%`;
        }

        renderAttendance(attendance);

        document.getElementById("searchAttendance")
            .addEventListener("input", function () {

                const query = this.value.toLowerCase();

                const filtered = attendance.filter(student =>
                    student.name.toLowerCase().includes(query)
                );

                renderAttendance(filtered);
            });
    }

   
    links.forEach(link => {

        if (link.textContent.trim().toLowerCase().includes("attendance")) {

            link.addEventListener("click", function (event) {
                event.preventDefault();
                showAttendance();
            });

        }

    });

});

