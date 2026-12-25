
document.addEventListener("DOMContentLoaded", function () {

    const main = document.querySelector(".main-content");
    const links = document.querySelectorAll(".sidebar nav a");

    let stack = [];
    let queue = [];
    let linkedList = [];
    let arrayValues = [];

    function showDataStructures() {

        main.innerHTML = `
            <section style="padding:10px;">

                <h1 style="color:#172554;">Data Structures Lab</h1>
                <p style="color:#64748b;">
                    Explore basic data structures with interactive operations.
                </p>

                <div style="
                    background:white;
                    padding:20px;
                    border-radius:15px;
                    margin:20px 0;
                    box-shadow:0 4px 18px rgba(0,0,0,0.06);
                ">
                    <h2>Choose Data Structure</h2>

                    <select id="dsSelect" style="
                        width:100%;
                        padding:12px;
                        margin:12px 0;
                        border:1px solid #cbd5e1;
                        border-radius:8px;
                    ">
                        <option value="array">Array</option>
                        <option value="stack">Stack</option>
                        <option value="queue">Queue</option>
                        <option value="linkedlist">Linked List</option>
                    </select>

                    <div id="dsControls"></div>

                    <div id="dsDisplay" style="
                        margin-top:20px;
                        min-height:100px;
                        padding:15px;
                        background:#f1f5f9;
                        border-radius:10px;
                    "></div>

                    <p id="dsMessage" style="color:#475569;">
                        Select an operation to begin.
                    </p>
                </div>

            </section>
        `;

        const select = document.getElementById("dsSelect");
        const controls = document.getElementById("dsControls");
        const display = document.getElementById("dsDisplay");
        const message = document.getElementById("dsMessage");

        function render() {

            const type = select.value;
            let values = [];

            if (type === "array") values = arrayValues;
            if (type === "stack") values = stack;
            if (type === "queue") values = queue;
            if (type === "linkedlist") values = linkedList;

            if (values.length === 0) {
                display.innerHTML = `
                    <p style="text-align:center;color:#64748b;">
                        Structure is empty
                    </p>`;
                return;
            }

            display.innerHTML = values.map((value, index) => `
                <span style="
                    display:inline-block;
                    background:#4f46e5;
                    color:white;
                    padding:14px 18px;
                    margin:5px;
                    border-radius:8px;
                    font-weight:bold;
                ">
                    ${value}
                    <small style="display:block;text-align:center;">
                        Index: ${index}
                    </small>
                </span>
                ${type === "linkedlist" && index !== values.length - 1
                    ? `<span style="color:#64748b;font-weight:bold;"> → </span>`
                    : ""}
            `).join("");
        }

        function setup() {

            const type = select.value;

            if (type === "array") {
                controls.innerHTML = `
                    <input id="dsValue" placeholder="Enter value"
                        style="padding:10px;margin:5px;">
                    <button id="dsAdd">Insert</button>
                    <button id="dsRemove">Delete Last</button>
                    <button id="dsSearch">Search</button>
                `;
            }

            if (type === "stack") {
                controls.innerHTML = `
                    <input id="dsValue" placeholder="Enter value">
                    <button id="dsAdd">Push</button>
                    <button id="dsRemove">Pop</button>
                    <button id="dsPeek">Peek</button>
                `;
            }
          

            if (type === "queue") {
                controls.innerHTML = `
                    <input id="dsValue" placeholder="Enter value">
                    <button id="dsAdd">Enqueue</button>
                    <button id="dsRemove">Dequeue</button>
                `;
            }

            if (type === "linkedlist") {
                controls.innerHTML = `
                    <input id="dsValue" placeholder="Enter value">
                    <button id="dsAdd">Insert</button>
                    <button id="dsRemove">Delete Last</button>
                    <button id="dsSearch">Search</button>
                `;
            }
              const complexityInfo = {
    array: "Access: O(1) | Search: O(n) | Insert/Delete at end: O(1)",
    stack: "Push: O(1) | Pop: O(1) | Peek: O(1)",
    queue: "Enqueue: O(1) | Dequeue: O(n) using array shift",
    linkedlist: "Search: O(n) | Insert at end: O(1) | Delete last: O(n)"
};

const info = document.createElement("div");
info.style.cssText = `
    background:#eef2ff;
    padding:12px;
    margin-top:15px;
    border-radius:8px;
    color:#3730a3;
`;
info.innerHTML = `
    <strong>Time Complexity:</strong> ${complexityInfo[type]}
    <br><br>
    <strong>Space Complexity:</strong> ${
        type === "array" ? "O(n)" :
        type === "stack" ? "O(n)" :
        type === "queue" ? "O(n)" : "O(n)"
    }
`;
controls.appendChild(info);

            const add = document.getElementById("dsAdd");
            const remove = document.getElementById("dsRemove");

            add.addEventListener("click", function () {

                const value = document.getElementById("dsValue").value.trim();

                if (!value) {
                    message.textContent = "Please enter a value.";
                    return;
                }

                if (type === "array") arrayValues.push(value);
                if (type === "stack") stack.push(value);
                if (type === "queue") queue.push(value);
                if (type === "linkedlist") linkedList.push(value);

                document.getElementById("dsValue").value = "";
                message.textContent = "Element inserted successfully!";
                render();
            });

            remove.addEventListener("click", function () {

                let removed;

                if (type === "array") removed = arrayValues.pop();
                if (type === "stack") removed = stack.pop();
                if (type === "queue") removed = queue.shift();
                if (type === "linkedlist") removed = linkedList.pop();

                message.textContent = removed === undefined
                    ? "Structure is empty!"
                    : "Removed: " + removed;

                render();
            });

            if (type === "stack") {
                document.getElementById("dsPeek")
                    .addEventListener("click", function () {
                        message.textContent = stack.length
                            ? "Top element: " + stack[stack.length - 1]
                            : "Stack is empty!";
                    });
            }

            if (type === "array" || type === "linkedlist") {
                document.getElementById("dsSearch")
                    .addEventListener("click", function () {

                        const value = document.getElementById("dsValue").value.trim();

                        const values = type === "array"
                            ? arrayValues
                            : linkedList;

                        const index = values.indexOf(value);

                        message.textContent = index !== -1
                            ? "Value found at index: " + index
                            : "Value not found!";
                    });
            }

            render();
        }

        select.addEventListener("change", setup);

        setup();
    }

    links.forEach(link => {
       if (link.textContent.trim().toLowerCase().includes("data structures")) {
            link.addEventListener("click", function (event) {
                event.preventDefault();
                showDataStructures();
            });
        }
    });

});
