// Array to store items
let items = [];

// Get DOM elements
const resultsDiv = document.getElementById('results');
const itemNameInput = document.getElementById('itemName');
const itemTypeSelect = document.getElementById('itemType');

// Initialize Chart
let ctx = document.getElementById('categoryChart').getContext('2d');
let categoryChart = new Chart(ctx, {
    type: 'pie',
    data: {
        labels: ['Plastic', 'Paper', 'Metal', 'Glass', 'Organic', 'E-waste'],
        datasets: [{
            label: 'Items per Category',
            data: [0, 0, 0, 0, 0, 0],
            backgroundColor: [
                '#ff6384',
                '#36a2eb',
                '#ffcd56',
                '#4bc0c0',
                '#9966ff',
                '#ff9f40'
            ],
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom'
            },
            title: {
                display: true,
                text: 'Recycle Item Category Distribution'
            }
        }
    }
});

// Add item function
function addItem() {
    const name = itemNameInput.value.trim();
    const type = itemTypeSelect.value;

    if (name === '') {
        alert('Please enter an item name!');
        return;
    }

    items.push({ name, type });
    displayItems();
    updateChart();
    itemNameInput.value = '';
}

// Display all items
function displayItems() {
    resultsDiv.innerHTML = '';

    if (items.length === 0) {
        resultsDiv.innerHTML = '<p>No items added yet.</p>';
        return;
    }

    items.forEach((item, index) => {
        const div = document.createElement('div');
        div.classList.add('item');
        div.innerHTML = `<span>${index + 1}. ${item.name}</span> - <span class="category">${item.type}</span>`;
        resultsDiv.appendChild(div);
    });
}

// Clear all items
function clearItems() {
    items = [];
    resultsDiv.innerHTML = '<p>No items added yet.</p>';
    updateChart();
}

// Count items per category
function getCategoryCounts() {
    const counts = {};
    items.forEach(item => {
        counts[item.type] = (counts[item.type] || 0) + 1;
    });
    return counts;
}

// Update pie chart
function updateChart() {
    const counts = getCategoryCounts();
    categoryChart.data.datasets[0].data = [
        counts['Plastic'] || 0,
        counts['Paper'] || 0,
        counts['Metal'] || 0,
        counts['Glass'] || 0,
        counts['Organic'] || 0,
        counts['E-waste'] || 0
    ];
    categoryChart.update();
}
