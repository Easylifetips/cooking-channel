// Array of your YouTube videos
// Replace with your actual YouTube video IDs
const videos = [
    {
        id: 'dQw4w9WgXcQ',
        title: 'Easy Pasta Recipe',
        description: 'Learn how to make delicious homemade pasta in just 30 minutes!'
    },
    {
        id: 'dQw4w9WgXcQ',
        title: 'Quick Vegetable Stir Fry',
        description: 'A healthy and tasty stir fry recipe perfect for weeknight dinners.'
    },
    {
        id: 'dQw4w9WgXcQ',
        title: 'Chocolate Brownies',
        description: 'Make these fudgy chocolate brownies that everyone will love!'
    },
    {
        id: 'dQw4w9WgXcQ',
        title: 'Homemade Pizza',
        description: 'Create delicious homemade pizza with your favorite toppings.'
    },
    {
        id: 'dQw4w9WgXcQ',
        title: 'Easy Soup Recipe',
        description: 'A warming and comforting soup recipe perfect for any season.'
    },
    {
        id: 'dQw4w9WgXcQ',
        title: 'Baking Tips & Tricks',
        description: 'Essential tips for perfect baking results every time.'
    }
];

// Function to load and display videos
function loadVideos() {
    const container = document.getElementById('videosContainer');
    container.innerHTML = '';

    videos.forEach(video => {
        const videoCard = document.createElement('div');
        videoCard.className = 'video-card';
        
        videoCard.innerHTML = `
            <div class="video-thumbnail">
                <iframe 
                    src="https://www.youtube.com/embed/${video.id}" 
                    allowfullscreen="" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    loading="lazy">
                </iframe>
            </div>
            <div class="video-info">
                <h3>${video.title}</h3>
                <p>${video.description}</p>
                <a href="https://www.youtube.com/watch?v=${video.id}" target="_blank" class="video-link">
                    Watch on YouTube →
                </a>
            </div>
        `;
        
        container.appendChild(videoCard);
    });
}

// Load videos when page loads
document.addEventListener('DOMContentLoaded', loadVideos);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});