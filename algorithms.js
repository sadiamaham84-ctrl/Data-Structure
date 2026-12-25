
document.addEventListener("DOMContentLoaded", function () {

    const main = document.querySelector(".main-content");
    const links = document.querySelectorAll(".sidebar nav a");

    let numbers = [45, 20, 60, 10, 35, 80, 25];
    let comparisons = 0;
    let swaps = 0;
    let running = false;

    function showAlgorithms() {

        main.innerHTML = `
            <section class="students-section">

                <h1>DSA Algorithms Visualizer</h1>
                <p>Explore searching and sorting algorithms visually.</p>

                <div class="student-controls">
                    <input id="arrayInput"
                    placeholder="Enter numbers: 45,20,60,10,35">

                    <button id="setArray">Set Array</button>
                </div>

                <h3>Select Algorithm</h3>

                <select id="algorithmSelect">
                    <option value="linear">Linear Search</option>
                    <option value="binary">Binary Search</option>
                    <option value="bubble">Bubble Sort</option>
                    <option value="selection">Selection Sort</option>
                    <option value="merge">Merge Sort</option>
                    <option value="quick">Quick Sort</option>
                </select>

                <div id="searchControls">
                    <input type="number" id="targetValue"
                    placeholder="Enter search value">
                </div>

                <button id="runAlgorithm">Run Algorithm</button>
                <button id="resetArray">Reset</button>

                <h2>Visualization</h2>

                <div id="barContainer"
                style="display:flex;align-items:flex-end;gap:8px;
                height:220px;padding:15px;
                background:#17243d;border-radius:10px;">
                </div>

                <h3>Algorithm Statistics</h3>

                <p id="comparisonCount">Comparisons: 0</p>
                <p id="swapCount">Swaps: 0</p>
                <p id="executionTime">Execution Time: 0 ms</p>
                <p id="complexity">Time Complexity: Select an algorithm</p>
                <p id="algorithmMessage">Ready to visualize!</p>

            </section>
        `;

        const container = document.getElementById("barContainer");

        function drawBars(highlight = -1, found = -1) {

            container.innerHTML = "";

            numbers.forEach((number, index) => {

                const bar = document.createElement("div");

                bar.style.cssText = `
                    flex:1;
                    height:${number * 2}px;
                    min-width:15px;
                    background:${index === found ? "#20c997" :
                    index === highlight ? "#f59e0b" : "#3478f6"};
                    border-radius:5px 5px 0 0;
                    display:flex;
                    align-items:flex-start;
                    justify-content:center;
                    color:white;
                    font-size:12px;
                    padding-top:5px;
                `;

                bar.textContent = number;
                container.appendChild(bar);

            });
        }

        function updateStats() {
            document.getElementById("comparisonCount").textContent =
                "Comparisons: " + comparisons;

            document.getElementById("swapCount").textContent =
                "Swaps: " + swaps;
        }

        function delay() {
            return new Promise(resolve => setTimeout(resolve, 350));
        }

        document.getElementById("setArray")
            .addEventListener("click", function () {

                const input = document.getElementById("arrayInput").value;

                const values = input.split(",").map(Number);

                if (values.length > 20 ||
                    values.some(value => !Number.isInteger(value) ||
                    value < 1 || value > 100)) {

                    alert("Enter 1 to 20 whole numbers between 1 and 100.");
                    return;
                }

                numbers = values;
                drawBars();
                document.getElementById("algorithmMessage").textContent =
                    "New array loaded!";
            });

        document.getElementById("resetArray")
            .addEventListener("click", function () {

                numbers = [45, 20, 60, 10, 35, 80, 25];
                comparisons = 0;
                swaps = 0;

                drawBars();
                updateStats();

                document.getElementById("executionTime").textContent =
                    "Execution Time: 0 ms";

                document.getElementById("algorithmMessage").textContent =
                    "Array reset successfully!";
            });

        document.getElementById("algorithmSelect")
            .addEventListener("change", function () {

                const searchMode =
                    this.value === "linear" || this.value === "binary";

                document.getElementById("searchControls").style.display =
                    searchMode ? "block" : "none";

            });

       
async function runSearch(type) {

    const targetInput = document.getElementById("targetValue").value;

    if (targetInput === "") {
        alert("Enter a number to search!");
        return;
    }

    const target = Number(targetInput);

    if (type === "binary") {

        if (numbers.some((value, index) =>
            index > 0 && numbers[index] < numbers[index - 1])) {

            alert("Binary Search requires a sorted array. Sort the array first.");
            return;
        }

        await binarySearch(target);
        return;
    }

    for (let i = 0; i < numbers.length; i++) {

        comparisons++;

        drawBars(i);
        updateStats();

        await delay();

        if (numbers[i] === target) {

            drawBars(i, i);

            document.getElementById("algorithmMessage").textContent =
                "Value found at index " + i;

            return;
        }
    }

    document.getElementById("algorithmMessage").textContent =
        "Value not found!";
}


        async function binarySearch(target) {

            let low = 0;
            let high = numbers.length - 1;

            while (low <= high) {

                let mid = Math.floor((low + high) / 2);

                comparisons++;

                drawBars(mid);
                updateStats();

                await delay();

                if (numbers[mid] === target) {

                    drawBars(mid, mid);

                    document.getElementById("algorithmMessage").textContent =
                        "Value found at index " + mid;

                    return;
                }

                if (numbers[mid] < target) {
                    low = mid + 1;
                } else {
                    high = mid - 1;
                }
            }

            document.getElementById("algorithmMessage").textContent =
                "Value not found!";
        }

        async function bubbleSort() {

            let arr = numbers;

            for (let i = 0; i < arr.length; i++) {

                for (let j = 0; j < arr.length - i - 1; j++) {

                    comparisons++;

                    drawBars(j);
                    updateStats();

                    await delay();

                    if (arr[j] > arr[j + 1]) {

                        [arr[j], arr[j + 1]] =
                        [arr[j + 1], arr[j]];

                        swaps++;
                    }

                    drawBars(j + 1);
                    updateStats();
                }
            }
        }

        async function selectionSort() {

            for (let i = 0; i < numbers.length - 1; i++) {

                let min = i;

                for (let j = i + 1; j < numbers.length; j++) {

                    comparisons++;

                    drawBars(j);
                    updateStats();

                    await delay();

                    if (numbers[j] < numbers[min]) {
                        min = j;
                    }
                }

                if (min !== i) {

                    [numbers[i], numbers[min]] =
                    [numbers[min], numbers[i]];

                    swaps++;
                }
            }
        }

        async function mergeSort(arr) {

            if (arr.length <= 1) return arr;

            const mid = Math.floor(arr.length / 2);

            const left = await mergeSort(arr.slice(0, mid));
            const right = await mergeSort(arr.slice(mid));

            let result = [];
            let i = 0;
            let j = 0;

            while (i < left.length && j < right.length) {

                comparisons++;

                if (left[i] <= right[j]) {
                    result.push(left[i++]);
                } else {
                    result.push(right[j++]);
                }
            }

            result = result.concat(left.slice(i), right.slice(j));

            numbers = result;
            drawBars();
            updateStats();

            await delay();

            return result;
        }

        async function quickSort(arr) {

            if (arr.length <= 1) return arr;

            const pivot = arr[arr.length - 1];

            let left = [];
            let right = [];

            for (let i = 0; i < arr.length - 1; i++) {

                comparisons++;

                if (arr[i] < pivot) {
                    left.push(arr[i]);
                } else {
                    right.push(arr[i]);
                }
            }

            const result = [
                ...await quickSort(left),
                pivot,
                ...await quickSort(right)
            ];

            numbers = result;
            drawBars();
            updateStats();

            await delay();

            return result;
        }

        document.getElementById("runAlgorithm")
            .addEventListener("click", async function () {

                if (running) return;

                running = true;

                comparisons = 0;
                swaps = 0;

                updateStats();

                const type =
                    document.getElementById("algorithmSelect").value;

                const start = performance.now();

                document.getElementById("algorithmMessage").textContent =
                    "Algorithm running...";

                try {

                    if (type === "linear" || type === "binary") {
                        await runSearch(type);
                    }

                    if (type === "bubble") {
                        await bubbleSort();
                    }

                    if (type === "selection") {
                        await selectionSort();
                    }

                    if (type === "merge") {
                        numbers = await mergeSort(numbers);
                    }

                    if (type === "quick") {
                        numbers = await quickSort(numbers);
                    }

                    drawBars();

                    const time = (performance.now() - start).toFixed(2);

const algorithmNames = {
    linear: "Linear Search",
    binary: "Binary Search",
    bubble: "Bubble Sort",
    selection: "Selection Sort",
    merge: "Merge Sort",
    quick: "Quick Sort"
};

const record = {
    algorithm: algorithmNames[type],
    type: type,
    comparisons: comparisons,
    swaps: (type === "bubble" || type === "selection") ? swaps : null,
    executionTime: Number(time),
    date: new Date().toLocaleString()
};

let history = JSON.parse(
    localStorage.getItem("smartCampusPerformance") || "[]"
);

history.push(record);

if (history.length > 30) {
    history.shift();
}

localStorage.setItem(
    "smartCampusPerformance",
    JSON.stringify(history)
);


                    document.getElementById("executionTime").textContent =
                        "Execution Time: " + time + " ms";

                    const complexity = {
                        linear: "O(n)",
                        binary: "O(log n)",
                        bubble: "O(n²)",
                        selection: "O(n²)",
                        merge: "O(n log n)",
                        quick: "Average O(n log n), Worst O(n²)"
                    };

                    document.getElementById("complexity").textContent =
                        "Time Complexity: " + complexity[type];

                    if (type.includes("Sort")) return;

                    document.getElementById("algorithmMessage").textContent =
                        "Algorithm completed!";

                } finally {
                    running = false;
                }

            });

        drawBars();
    }

    
    links.forEach(link => {

        if (link.textContent.trim().toLowerCase().includes("algorithm lab")) {

            link.addEventListener("click", function (event) {
                event.preventDefault();
                showAlgorithms();
            });

        }

    });

    window.showAlgorithms = showAlgorithms;

});
