
document.addEventListener("DOMContentLoaded", function () {

    const main = document.querySelector(".main-content");
    const links = document.querySelectorAll(".sidebar nav a");

    function showPerformance() {

        const history = JSON.parse(
            localStorage.getItem("smartCampusPerformance") || "[]"
        );

        const latest = history.length
            ? history[history.length - 1]
            : null;

        const latestSwaps = latest && latest.swaps !== null
            ? latest.swaps
            : "N/A";

        const maxComparisons = Math.max(
            1,
            ...history.map(item => item.comparisons)
        );

        main.innerHTML = `
            <section style="padding:10px;">

                <h1 style="color:#172554;">Performance Analytics</h1>
                <p style="color:#64748b;">
                    Smart Campus System — Actual Algorithm Results
                </p>

                <div style="
                    display:grid;
                    grid-template-columns:repeat(auto-fit,minmax(180px,1fr));
                    gap:18px;
                    margin:25px 0;
                ">

                    <div class="card">
                        <h3>Algorithms Run</h3>
                        <h2 style="color:#6366f1;">${history.length}</h2>
                    </div>

                    <div class="card">
                        <h3>Last Comparisons</h3>
                        <h2 style="color:#0891b2;">
                            ${latest ? latest.comparisons : 0}
                        </h2>
                    </div>

                    <div class="card">
                        <h3>Last Swaps</h3>
                        <h2 style="color:#8b5cf6;">${latestSwaps}</h2>
                    </div>

                    <div class="card">
                        <h3>Last Run Time</h3>
                        <h2 style="color:#16a34a;">
                            ${latest ? latest.executionTime + " ms" : "—"}
                        </h2>
                    </div>

                </div>

                <div style="
                    background:white;
                    padding:24px;
                    border-radius:16px;
                    box-shadow:0 4px 18px rgba(0,0,0,0.06);
                    margin-bottom:24px;
                    overflow-x:auto;
                ">

                    <h2 style="color:#172554;">Algorithm Complexity</h2>
                    <p style="color:#64748b;">Theoretical time complexity comparison</p>

                    <table style="
                        width:100%;
                        border-collapse:collapse;
                        color:#1e293b;
                        margin-top:18px;
                        font-size:14px;
                    ">
                        <thead>
                            <tr style="background:#263b80;color:white;">
                                <th style="padding:14px;text-align:left;">Algorithm</th>
                                <th style="padding:14px;">Best Case</th>
                                <th style="padding:14px;">Average Case</th>
                                <th style="padding:14px;">Worst Case</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${[
                                ["Linear Search","O(1)","O(n)","O(n)"],
                                ["Binary Search","O(1)","O(log n)","O(log n)"],
                                ["Bubble Sort","O(n)","O(n²)","O(n²)"],
                                ["Selection Sort","O(n²)","O(n²)","O(n²)"],
                                ["Merge Sort","O(n log n)","O(n log n)","O(n log n)"],
                                ["Quick Sort","O(n log n)","O(n log n)","O(n²)"]
                            ].map(row => `
                                <tr>
                                    ${row.map(cell => `
                                        <td style="
                                            padding:14px;
                                            text-align:${cell.startsWith("O(") ? "center" : "left"};
                                            border-bottom:1px solid #dbe2f0;
                                        ">${cell}</td>
                                    `).join("")}
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>

                <div style="
                    background:white;
                    padding:24px;
                    border-radius:16px;
                    box-shadow:0 4px 18px rgba(0,0,0,0.06);
                    margin-bottom:24px;
                ">

                    <h2 style="color:#172554;">Actual Algorithm Performance</h2>
                    <div style="
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
    gap:20px;
    margin:25px 0;
">

    <div>
        <h3>Comparisons Chart</h3>
        <canvas id="comparisonChart"></canvas>
    </div>

    <div>
        <h3>Swaps Chart</h3>
        <canvas id="swapsChart"></canvas>
    </div>

    <div>
        <h3>Execution Time Chart</h3>
        <canvas id="timeChart"></canvas>
    </div>

</div>
                    <p style="color:#64748b;">
                        Comparison counts from your Algorithm Lab runs
                    </p>

                    ${
                        history.length
                        ? history.map(item => `
                            <div style="margin:22px 0;">
                                <div style="
                                    display:flex;
                                    justify-content:space-between;
                                    gap:10px;
                                    color:#334155;
                                    margin-bottom:8px;
                                ">
                                    <strong>${item.algorithm}</strong>
                                    <strong>${item.comparisons} comparisons</strong>
                                </div>

                                <div style="
                                    height:13px;
                                    background:#e2e8f0;
                                    border-radius:20px;
                                    overflow:hidden;
                                ">
                                    <div style="
                                        width:${(item.comparisons / maxComparisons) * 100}%;
                                        height:100%;
                                        background:linear-gradient(90deg,#3478f6,#8b5cf6);
                                        border-radius:20px;
                                    "></div>
                                </div>
                                <small style="color:#64748b;">
                                    ${item.date}
                                </small>
                            </div>
                        `).join("")
                        : `<p style="color:#64748b;">
                            No algorithm runs recorded yet. Run an algorithm in Algorithm Lab to see actual results here.
                           </p>`
                    }

                </div>

                <div style="
                    background:white;
                    padding:24px;
                    border-radius:16px;
                    box-shadow:0 4px 18px rgba(0,0,0,0.06);
                    overflow-x:auto;
                ">

                    <h2 style="color:#172554;">Run History</h2>

                    <table style="
                        width:100%;
                        border-collapse:collapse;
                        color:#1e293b;
                        margin-top:15px;
                    ">
                        <thead>
                            <tr style="background:#eef2ff;">
                                <th style="padding:12px;">Algorithm</th>
                                <th style="padding:12px;">Comparisons</th>
                                <th style="padding:12px;">Swaps</th>
                                <th style="padding:12px;">Time (ms)</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${
                                history.length
                                ? history.slice().reverse().map(item => `
                                    <tr>
                                        <td style="padding:12px;border-bottom:1px solid #e2e8f0;">
                                            ${item.algorithm}
                                        </td>
                                        <td style="padding:12px;text-align:center;border-bottom:1px solid #e2e8f0;">
                                            ${item.comparisons}
                                        </td>
                                        <td style="padding:12px;text-align:center;border-bottom:1px solid #e2e8f0;">
                                            ${item.swaps === null ? "N/A" : item.swaps}
                                        </td>
                                        <td style="padding:12px;text-align:center;border-bottom:1px solid #e2e8f0;">
                                            ${item.executionTime}
                                        </td>
                                    </tr>
                                `).join("")
                                : `<tr><td colspan="4" style="padding:15px;">No runs recorded yet.</td></tr>`
                            }
                        </tbody>
                    </table>

                </div>

            </section>
        
                `;

        // Prepare chart data
        const labels = history.map(item => item.algorithm);

        const comparisonData = history.map(
            item => item.comparisons
        );

       const swapsData = history.map(
    item => item.swaps === null ? 0 : item.swaps
);

        const timeData = history.map(
            item => item.executionTime
        );

        // Comparisons Chart
        new Chart(document.getElementById("comparisonChart"), {
            type: "bar",
            data: {
                labels: labels,
                datasets: [{
                    label: "Comparisons",
                    data: comparisonData,
                    backgroundColor: "#3478f6"
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: true }
                }
            }
        });

        // Swaps Chart
        new Chart(document.getElementById("swapsChart"), {
            type: "bar",
            data: {
                labels: labels,
                datasets: [{
                    label: "Swaps",
                    data: swapsData,
                    backgroundColor: "#8b5cf6"
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: true }
                }
            }
        });

        // Execution Time Chart
        new Chart(document.getElementById("timeChart"), {
            type: "bar",
            data: {
                labels: labels,
                datasets: [{
                    label: "Execution Time (ms)",
                    data: timeData,
                    backgroundColor: "#16a34a"
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: true }
                }
            }
        });
    }

    links.forEach(link => {
       if (link.textContent.trim().toLowerCase().includes("performance")) {
            link.addEventListener("click", function (event) {
                event.preventDefault();
                showPerformance();
            });
        }
    });

});
