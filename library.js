
document.addEventListener("DOMContentLoaded", function () {

  let books = JSON.parse(localStorage.getItem("smartCampusBooks"));

if (!books) {
    books = [
        { id: 1, title: "Data Structures", author: "Mark Allen", status: "Available" },
        { id: 2, title: "Artificial Intelligence", author: "Stuart Russell", status: "Issued" },
        { id: 3, title: "Python Programming", author: "John Zelle", status: "Available" },
        { id: 4, title: "Database Systems", author: "Elmasri", status: "Available" }
    ];

    localStorage.setItem("smartCampusBooks", JSON.stringify(books));
}

    const main = document.querySelector(".main-content");
    const links = document.querySelectorAll(".sidebar nav a");

    function showLibrary() {

        main.innerHTML = `
            <section class="students-section">

                <h1>Library Management</h1>
                <p>Manage books and library records.</p>

                <div class="student-controls">
                    <input type="text"
                        id="searchBook"
                        placeholder="Search books...">

                    <button id="addBookBtn">+ Add Book</button>
                </div>

                <div id="bookForm" style="display:none;">
                    <h3>Add New Book</h3>

                    <input id="bookTitle" placeholder="Book Title">
                    <input id="bookAuthor" placeholder="Author Name">

                    <button id="saveBookBtn">Save Book</button>
                </div>

                <h2>Book Records</h2>

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Book Title</th>
                            <th>Author</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody id="bookTable"></tbody>
                </table>

            </section>
        `;

        const table = document.getElementById("bookTable");

        function renderBooks(list) {
            table.innerHTML = "";

            list.forEach(book => {
                const row = document.createElement("tr");

                [book.id, book.title, book.author, book.status]
                    .forEach(value => {
                        const cell = document.createElement("td");
                        cell.textContent = value;
                        row.appendChild(cell);
                    });

                const actionCell = document.createElement("td");
                const button = document.createElement("button");

                button.textContent =
                    book.status === "Available" ? "Issue" : "Return";

                button.addEventListener("click", function () {
                    book.status =
                        book.status === "Available" ? "Issued" : "Available";
                        localStorage.setItem("smartCampusBooks", JSON.stringify(books));

                    renderBooks(books);
                });

                actionCell.appendChild(button);
                row.appendChild(actionCell);
                table.appendChild(row);
            });
        }

        renderBooks(books);

        document.getElementById("addBookBtn")
            .addEventListener("click", function () {
                document.getElementById("bookForm").style.display = "block";
            });

        document.getElementById("saveBookBtn")
            .addEventListener("click", function () {

                const title = document.getElementById("bookTitle").value.trim();
                const author = document.getElementById("bookAuthor").value.trim();

                if (!title || !author) {
                    alert("Please fill all fields!");
                    return;
                }

                books.push({
                    id: books.length + 1,
                    title: title,
                    author: author,
                    status: "Available"
                });
                localStorage.setItem("smartCampusBooks", JSON.stringify(books));

                renderBooks(books);

                document.getElementById("bookTitle").value = "";
                document.getElementById("bookAuthor").value = "";
                document.getElementById("bookForm").style.display = "none";
            });

        document.getElementById("searchBook")
            .addEventListener("input", function () {

                const query = this.value.toLowerCase();

                const filtered = books.filter(book =>
                    book.title.toLowerCase().includes(query) ||
                    book.author.toLowerCase().includes(query)
                );

                renderBooks(filtered);
            });
    }

   
    links.forEach(link => {
        if (link.textContent.trim().toLowerCase().includes("library")) {
            link.addEventListener("click", function (event) {
                event.preventDefault();
                showLibrary();
            });
        }
    });

});

