// Function to load data from JSON file
async function loadJsonData() {
    try {
        const response = await fetch('data.json');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error loading JSON data:', error);
        // Fallback to hardcoded data if JSON file is not available
        return {
            techStack: [
                {
                    id: 1,
                    name: "MongoDB",
                    description: "A source-available cross-platform document-oriented database program",
                    category: "Database",
                    icon: "database"
                },
                {
                    id: 2,
                    name: "Node.js",
                    description: "An open-source, cross-platform, JavaScript runtime environment",
                    category: "Runtime",
                    icon: "server"
                },
                {
                    id: 3,
                    name: "Express",
                    description: "A back-end web application framework for Node.js",
                    category: "Framework",
                    icon: "framework"
                },
                {
                    id: 4,
                    name: "React Native",
                    description: "A cross-platform framework for building native apps using React",
                    category: "Framework",
                    icon: "mobile"
                },
                {
                    id: 5,
                    name: "JavaScript",
                    description: "A programming language that conforms to the ECMAScript specification",
                    category: "Language",
                    icon: "code"
                },
                {
                    id: 6,
                    name: "Nginx",
                    description: "A web server that can also be used as a reverse proxy, load balancer, and HTTP cache",
                    category: "Server",
                    icon: "server"
                }
            ],
            dynamicElements: [
                {
                    id: 1,
                    title: "Dynamic Element 1",
                    content: "This is the first dynamic element loaded from JSON data",
                    action: "Click Me",
                    type: "info"
                },
                {
                    id: 2,
                    title: "Dynamic Element 2",
                    content: "This is the second dynamic element with interactive functionality",
                    action: "Learn More",
                    type: "feature"
                },
                {
                    id: 3,
                    title: "Dynamic Element 3",
                    content: "This demonstrates how JSON data can be dynamically rendered",
                    action: "Explore",
                    type: "demo"
                }
            ]
        };
    }
}

// Initialize data from JSON
let techStackData = [];
let dynamicContent = [];

// Function to initialize data when page loads
async function initializeData() {
    const jsonData = await loadJsonData();
    techStackData = jsonData.techStack || jsonData.techStackData || [];
    dynamicContent = jsonData.dynamicElements || jsonData.dynamicContent || [];
}

// Function to render tech stack cards
function renderTechStack(data) {
    const container = document.getElementById('tech-stack-container');
    container.innerHTML = ''; // Clear existing content
    
    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'tech-card';
        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <small>Category: ${item.category}</small>
        `;
        container.appendChild(card);
    });
}

// Function to render dynamic content
function renderDynamicContent(data) {
    const container = document.getElementById('dynamic-content');
    container.innerHTML = ''; // Clear existing content
    
    data.forEach(item => {
        const element = document.createElement('div');
        element.className = 'dynamic-element';
        element.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.content}</p>
            <button class="btn" onclick="handleElementAction(${item.id})">${item.action}</button>
        `;
        container.appendChild(element);
    });
}

// Function to handle dynamic element actions
function handleElementAction(id) {
    alert(`Action triggered for element with ID: ${id}`);
    
    // Example of updating content dynamically
    const element = document.querySelector(`.dynamic-element:nth-child(${id}) h3`);
    if (element) {
        element.textContent = `Updated Element ${id}`;
    }
}

// Function to add a new dynamic element
function addNewElement() {
    const newElement = {
        id: dynamicContent.length + 1,
        title: `Dynamic Element ${dynamicContent.length + 1}`,
        content: `This is a newly added dynamic element`,
        action: "New Action"
    };
    
    dynamicContent.push(newElement);
    renderDynamicContent(dynamicContent);
}

// Function to filter tech stack by category
function filterTechStack(category) {
    if (category === 'all') {
        renderTechStack(techStackData);
    } else {
        const filteredData = techStackData.filter(item => item.category === category);
        renderTechStack(filteredData);
    }
}

// Function to initialize the page
async function initPage() {
    // Initialize data from JSON
    await initializeData();
    
    // Render initial content
    renderTechStack(techStackData);
    renderDynamicContent(dynamicContent);
    
    // Add event listeners
    document.querySelector('.cta-button').addEventListener('click', function() {
        alert('Get Started button clicked!');
    });
    
    // Add a button to add new elements
    const addButton = document.createElement('button');
    addButton.className = 'btn btn-secondary';
    addButton.textContent = 'Add New Element';
    addButton.style.margin = '1rem 0';
    addButton.onclick = addNewElement;
    
    const dynamicSection = document.getElementById('dynamic-content');
    dynamicSection.parentNode.insertBefore(addButton, dynamicSection);
    
    // Add filter buttons for tech stack
    const filterContainer = document.createElement('div');
    filterContainer.style.textAlign = 'center';
    filterContainer.style.margin = '1rem 0';
    
    // Get unique categories from the data
    const categories = ['all', ...new Set(techStackData.map(item => item.category))];
    categories.forEach(category => {
        const filterBtn = document.createElement('button');
        filterBtn.className = 'btn';
        filterBtn.textContent = category;
        filterBtn.style.margin = '0 0.5rem';
        filterBtn.onclick = () => filterTechStack(category);
        filterContainer.appendChild(filterBtn);
    });
    
    const techSection = document.getElementById('tech-stack-container');
    techSection.parentNode.insertBefore(filterContainer, techSection);
}

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', initPage);

// Example of fetching data from an API (simulated)
async function fetchDynamicData() {
    // Simulating an API call
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, title: "API Data 1", content: "Data fetched from API", action: "View" },
                { id: 2, title: "API Data 2", content: "Additional API content", action: "Process" }
            ]);
        }, 1000);
    });
}

// Uncomment the following lines if you want to load data from an API
/*
fetchDynamicData().then(data => {
    console.log('Fetched data:', data);
    // Process the fetched data as needed
});
*/