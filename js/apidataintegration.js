// API Endpoint
const API_URL = "https://jsonplaceholder.typicode.com/posts";

// DOM Elements
const postsContainer = document.getElementById("postsContainer");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const searchInput = document.getElementById("searchInput");
const postCount = document.getElementById("postCount");

let allPosts = [];

// Fetch Posts from API
async function fetchPosts() {

    // Show loading indicator
    loading.style.display = "block";
    loading.textContent = "Loading...";

    // reset
    error.textContent = "";
    postsContainer.innerHTML = "";
    postCount.textContent = "";

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        // converts into json data
        const posts = await response.json();

        allPosts = posts;

        displayPosts(allPosts);

    } catch (err) {

        // Handle API errors
        error.textContent = `Failed to load posts: ${err.message}`;

        console.error("API Error:", err);

    } finally {

        // Hide loading indicator
        loading.style.display = "none";
    }
}

function displayPosts(posts) {

    // Clear existing posts
    postsContainer.innerHTML = "";

    if (posts.length === 0) {
        postsContainer.innerHTML =
            '<p class="no-results">No posts found.</p>';

        postCount.textContent = "Posts: 0";
        return;
    }

    // Update post count
    postCount.textContent = `Showing ${posts.length} posts`;

    // Create post cards
    posts.forEach(post => {

        const postCard = document.createElement("div");
        postCard.classList.add("post-card");

        const title = document.createElement("h3");
        title.textContent = post.title;

        const body = document.createElement("p");
        body.textContent = post.body;

        const postId = document.createElement("span");
        postId.classList.add("post-id");
        postId.textContent = `Post : ${post.id}`;

        // Add elements to card
        postCard.appendChild(title);
        postCard.appendChild(body);
        postCard.appendChild(postId);

        // Add card to container
        postsContainer.appendChild(postCard);
    });
}

// Search Posts by Title
function searchPosts() {

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredPosts = allPosts.filter(post =>
        post.title.toLowerCase().includes(searchText)
    );

    displayPosts(filteredPosts);
}

// Listen for search input
searchInput.addEventListener("input", searchPosts);

// Fetch posts when page loads
fetchPosts();
