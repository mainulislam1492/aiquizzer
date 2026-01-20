// // Custom plugin to draw the horizontal lines (0 and 100)
// const horizontalLinePlugin = {
//     id: 'customHorizontalLines',
//     beforeDraw: (chart) => {
//         const { ctx, chartArea: { left, right }, scales: { y } } = chart;
//         ctx.save();

//         // Function to draw a line
//         const drawLine = (value, color) => {
//             // Check if value is within chart range
//             if (y.min < value && y.max > value) {
//                 const yPos = y.getPixelForValue(value);

//                 ctx.strokeStyle = color;
//                 ctx.lineWidth = 2;

//                 // Dashed line for goal (100)
//                 if (value === 100) {
//                     ctx.setLineDash([5, 5]); // Dashed line
//                     ctx.strokeStyle = 'rgb(245, 158, 11)'; // Orange/Yellow
//                 } else {
//                     ctx.setLineDash([]); // Solid line for 0
//                     ctx.strokeStyle = 'rgb(52, 211, 153)'; // Greenish
//                 }

//                 ctx.beginPath();
//                 ctx.moveTo(left, yPos);
//                 ctx.lineTo(right, yPos);
//                 ctx.stroke();
//             }
//         };

//         // Draw lines at Y=0 and Y=100
//         drawLine(0, 'rgb(52, 211, 153)');
//         drawLine(100, 'rgb(245, 158, 11)');

//         ctx.restore();
//     }
// };

// // Sample data points approximating the user's graph (Contest 1 to Contest 8)
// const contestScores = [
//     { label: 'Initial', score: 0, color: 'rgb(52, 211, 153)' },
//     { label: '', score: 35, color: 'rgb(52, 211, 153)' },
//     { label: '', score: 75, color: 'rgb(239, 68, 68)' },
//     { label: '', score: 13, color: 'rgb(239, 68, 68)' },
//     { label: '', score: 50, color: 'rgb(245, 158, 11)' },
//     { label: '', score: 90, color: 'rgb(245, 158, 11)' },
//     { label: '', score: 60, color: 'rgb(99, 102, 241)' },
//     { label: '', score: 100, color: 'rgb(245, 158, 11)' },
//     { label: '', score: 85, color: 'rgb(239, 68, 68)' },
//     { label: '', score: 98, color: 'rgb(245, 158, 11)' },
// ];

// function initializeChart() {
//     // নিশ্চিত করুন যে Chart.js লোড হয়েছে
//     if (typeof Chart === 'undefined') {
//         console.error("Chart.js is not loaded.");
//         return;
//     }

//     const ctx = document.getElementById('performanceChart');
//     if (!ctx) {
//         console.error("Canvas element 'performanceChart' not found.");
//         return;
//     }

//     const data = {
//         labels: contestScores.map(d => d.label),
//         datasets: [{
//             label: 'স্কোর',
//             data: contestScores.map(d => d.score),
//             borderColor: 'rgb(129, 140, 248)', // Light Purple/Blue line
//             backgroundColor: 'rgba(129, 140, 248, 0.2)',
//             tension: 0.4, // Smooth curve
//             fill: false,
//             pointRadius: 6,
//             pointHoverRadius: 8,
//             pointBackgroundColor: contestScores.map(d => d.color),
//             pointBorderColor: '#fff',
//             pointBorderWidth: 2,
//             borderWidth: 3,
//         }]
//     };

//     const config = {
//         type: 'line',
//         data: data,
//         plugins: [horizontalLinePlugin], // Add the custom plugin
//         options: {
//             responsive: true,
//             maintainAspectRatio: false,
//             scales: {
//                 x: {
//                     // X-axis configuration
//                     grid: {
//                         color: 'rgba(255, 255, 255, 0.1)', // Light grid lines
//                         borderColor: 'rgba(255, 255, 255, 0.2)',
//                     },
//                     ticks: {
//                         //color: 'var(--text-color)',
//                         color : '#FFFFFF',
//                     },
//                 },
//                 y: {
//                     // Y-axis configuration
//                     beginAtZero: false,
//                     min: -25,
//                     max: 125,
//                     ticks: {
//                         stepSize: 25,
//                         //color: 'var(--text-color)',
//                        color : '#FFFFFF',
//                     },
//                     grid: {
//                         color: 'rgba(255, 255, 255, 0.1)', // Light grid lines
//                         borderColor: 'rgba(255, 255, 255, 0.2)',
//                     },
//                 }
//             },
//             plugins: {
//                 legend: {
//                     display: false, // Hide legend
//                 },
//                 tooltip: {
//                     backgroundColor: 'rgba(55, 65, 81, 0.9)', // Darker background for tooltip
//                     titleColor: '#fff',
//                     bodyColor: '#fff',
//                     borderColor: 'rgb(129, 140, 248)',
//                     borderWidth: 1,
//                     callbacks: {
//                         label: function(context) {
//                             return ` স্কোর: ${context.parsed.y}`;
//                         }
//                     }
//                 }
//             }
//         }
//     };

//     new Chart(ctx, config);
// }

// // Initialize chart once the window is loaded
// window.onload = initializeChart;


//  New code 

// // Custom plugin to draw the horizontal lines (0 and 100)
// // import { scoreList, storedArray } from './script.js';
// const horizontalLinePlugin = {
//     id: 'customHorizontalLines',
//     beforeDraw: (chart) => {
//         const { ctx, chartArea: { left, right }, scales: { y } } = chart;
//         ctx.save();

//         // Function to draw a line
//         const drawLine = (value, color) => {
//             // Check if value is within chart range
//             if (y.min < value && y.max > value) {
//                 const yPos = y.getPixelForValue(value);

//                 ctx.strokeStyle = color;
//                 ctx.lineWidth = 2;

//                 // Dashed line for goal (100)
//                 if (value === 100) {
//                     ctx.setLineDash([5, 5]); // Dashed line
//                     ctx.strokeStyle = 'rgb(245, 158, 11)'; // Orange/Yellow
//                 } else {
//                     ctx.setLineDash([]); // Solid line for 0
//                     ctx.strokeStyle = 'rgb(52, 211, 153)'; // Greenish
//                 }

//                 ctx.beginPath();
//                 ctx.moveTo(left, yPos);
//                 ctx.lineTo(right, yPos);
//                 ctx.stroke();
//             }
//         };

//         // Draw lines at Y=0 and Y=100
//         drawLine(0, 'rgb(52, 211, 153)');
//         drawLine(100, 'rgb(245, 158, 11)');

//         ctx.restore();
//     }
// };

// let MList; // declare first
// let contestScores;

// function receiveData(arr) {
//     console.log(arr);
//     MList = arr; // assign MList
//     buildContestScores(); // call function AFTER MList is assigned
// }

// function buildContestScores() {
//     if (!MList) {
//         console.error('MList is undefined!');
//         return;
//     }

//     const colors = [
//         'rgb(52, 211, 153)',
//         'rgb(52, 211, 153)',
//         'rgb(239, 68, 68)',
//         'rgb(239, 68, 68)',
//         'rgb(245, 158, 11)',
//         'rgb(245, 158, 11)',
//         'rgb(99, 102, 241)',
//         'rgb(245, 158, 11)',
//         'rgb(239, 68, 68)',
//         'rgb(245, 158, 11)'
//     ];

//     contestScores = MList.map((score, index) => ({
//         label: '',
//         score: score,
//         color: colors[index % colors.length]
//     }));

//     console.log("Hello 1 ", contestScores);
//      initializeChart();
// }

// // Sample data points approximating the user's graph (Contest 1 to Contest 8)
// // const contestScores = [
// //     { label: 'Initial', score: 0, color: 'rgb(52, 211, 153)' },
// //     { label: '', score: 35, color: 'rgb(52, 211, 153)' },
// //     { label: '', score: 75, color: 'rgb(239, 68, 68)' },
// //     { label: '', score: 13, color: 'rgb(239, 68, 68)' },
// //     { label: '', score: 50, color: 'rgb(245, 158, 11)' },
// //     { label: '', score: 90, color: 'rgb(245, 158, 11)' },
// //     { label: '', score: 60, color: 'rgb(99, 102, 241)' },
// //     { label: '', score: 100, color: 'rgb(245, 158, 11)' },
// //     { label: '', score: 85, color: 'rgb(239, 68, 68)' },
// //     { label: '', score: 98, color: 'rgb(245, 158, 11)' },
// // ];

// function initializeChart() {
//     // নিশ্চিত করুন যে Chart.js লোড হয়েছে
//     if (typeof Chart === 'undefined') {
//         console.error("Chart.js is not loaded.");
//         return;
//     }

//     const ctx = document.getElementById('performanceChart');
//     if (!ctx) {
//         console.error("Canvas element 'performanceChart' not found.");
//         return;
//     }

//     const data = {
//         labels: contestScores.map(d => d.label),
//         datasets: [{
//             label: 'স্কোর',
//             data: contestScores.map(d => d.score),
//             borderColor: 'rgb(129, 140, 248)', // Light Purple/Blue line
//             backgroundColor: 'rgba(129, 140, 248, 0.2)',
//             tension: 0.4, // Smooth curve
//             fill: false,
//             pointRadius: 6,
//             pointHoverRadius: 8,
//             pointBackgroundColor: contestScores.map(d => d.color),
//             pointBorderColor: '#fff',
//             pointBorderWidth: 2,
//             borderWidth: 3,
//         }]
//     };

//     const config = {
//         type: 'line',
//         data: data,
//         plugins: [horizontalLinePlugin], // Add the custom plugin
//         options: {
//             responsive: true,
//             maintainAspectRatio: false,
//             scales: {
//                 x: {
//                     // X-axis configuration
//                     grid: {
//                         color: 'rgba(255, 255, 255, 0.1)', // Light grid lines
//                         borderColor: 'rgba(255, 255, 255, 0.2)',
//                     },
//                     ticks: {
//                         //color: 'var(--text-color)',
//                         color : '#FFFFFF',
//                     },
//                 },
//                 y: {
//                     // Y-axis configuration
//                     beginAtZero: false,
//                     min: -25,
//                     max: 125,
//                     ticks: {
//                         stepSize: 25,
//                         //color: 'var(--text-color)',
//                        color : '#FFFFFF',
//                     },
//                     grid: {
//                         color: 'rgba(255, 255, 255, 0.1)', // Light grid lines
//                         borderColor: 'rgba(255, 255, 255, 0.2)',
//                     },
//                 }
//             },
//             plugins: {
//                 legend: {
//                     display: false, // Hide legend
//                 },
//                 tooltip: {
//                     backgroundColor: 'rgba(55, 65, 81, 0.9)', // Darker background for tooltip
//                     titleColor: '#fff',
//                     bodyColor: '#fff',
//                     borderColor: 'rgb(129, 140, 248)',
//                     borderWidth: 1,
//                     callbacks: {
//                         label: function(context) {
//                             return ` স্কোর: ${context.parsed.y}`;
//                         }
//                     }
//                 }
//             }
//         }
//     };

//     new Chart(ctx, config);
// }

// // Initialize chart once the window is loaded
// window.onload = initializeChart;

const horizontalLinePlugin = {
    id: 'customHorizontalLines',
    beforeDraw: (chart) => {
        const { ctx, chartArea: { left, right }, scales: { y } } = chart;
        ctx.save();

        const drawLine = (value, color) => {
            if (y.min < value && y.max > value) {
                const yPos = y.getPixelForValue(value);

                ctx.beginPath();
                ctx.moveTo(left, yPos);
                ctx.lineTo(right, yPos);

                if (value === 100) {
                    ctx.setLineDash([5, 5]);
                    ctx.strokeStyle = 'rgb(245, 158, 11)';
                } else {
                    ctx.setLineDash([]);
                    ctx.strokeStyle = 'rgb(52, 211, 153)';
                }

                ctx.lineWidth = 2;
                ctx.stroke();
            }
        };

        drawLine(0, 'rgb(52, 211, 153)');
        drawLine(100, 'rgb(245, 158, 11)');
        ctx.restore();
    }
};

let MList;           // Array from your DB
let contestScores;   // Chart data
let myChart;         // Chart.js instance

// function receiveData(arr) {
//     // Allow empty array to render empty chart
//     MList = arr || [];
//     buildContestScores();
// }
function receiveData(arr) {
    // 1. Handle the array
    MList = arr || [];
    
    // 2. Calculate Total Attempts (Size of the array)
    const totalAttempts = MList.length;
    
    // 3. Calculate Average Score
    let averageScore = 0;
    if (totalAttempts > 0) {
        const sum = MList.reduce((acc, curr) => acc + curr, 0);
        averageScore = Math.round(sum / totalAttempts);
    }

    // 4. Update the HTML elements
    const avgElement = document.getElementById('avg-score');
    const totalElement = document.getElementById('total-attempts');

    if (avgElement) avgElement.innerText = `${averageScore}%`;
    if (totalElement) totalElement.innerText = totalAttempts;

    // 5. Build the chart as before
    buildContestScores();
}

function buildContestScores() {
    // if (!MList || MList.length === 0) return; // Removed to allow empty chart

    const colors = [
        'rgb(52, 211, 153)',
        'rgb(52, 211, 153)',
        'rgb(239, 68, 68)',
        'rgb(239, 68, 68)',
        'rgb(245, 158, 11)',
        'rgb(245, 158, 11)',
        'rgb(99, 102, 241)',
        'rgb(245, 158, 11)',
        'rgb(239, 68, 68)',
        'rgb(245, 158, 11)'
    ];

    contestScores = MList.map((score, index) => ({
        label: `Contest ${index + 1}`,
        score: score,
        color: colors[index % colors.length]
    }));

    initializeChart();
}



function initializeChart() {
    // if (!contestScores || contestScores.length === 0) return; // Removed to allow empty chart

    const ctx = document.getElementById('performanceChart');
    if (!ctx) {
        console.error("Canvas element 'performanceChart' not found.");
        return;
    }

    // Destroy old chart if it exists
    if (myChart) {
        myChart.destroy();
    }

    const data = {
        labels: contestScores.map(d => d.label),
        datasets: [{
            label: 'স্কোর',
            data: contestScores.map(d => d.score),
            borderColor: 'rgb(129, 140, 248)',
            backgroundColor: 'rgba(129, 140, 248, 0.2)',
            tension: 0.4,
            fill: false,
            pointRadius: 6,
            pointHoverRadius: 8,
            pointBackgroundColor: contestScores.map(d => d.color),
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            borderWidth: 3
        }]
    };

    const config = {
        type: 'line',
        data: data,
        plugins: [horizontalLinePlugin],
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.1)' } },
                y: { min: -25, max: 125, ticks: { stepSize: 25, color: '#fff' }, grid: { color: 'rgba(255,255,255,0.1)' } }
            },
            plugins: { legend: { display: false } }
        }
    };

    myChart = new Chart(ctx, config);
}



