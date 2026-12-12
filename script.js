const loadBtn = document.getElementById("loadBtn");
const statusText = document.getElementById("statusText");
const cardsGrid = document.getElementById("cardsGrid");

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=6";

function renderPosts(posts) {
  cardsGrid.innerHTML = "";

  posts.forEach((post) => {
    const card = document.createElement("article");
    card.className = "post-card";

    const heading = document.createElement("h2");
    heading.textContent = post.title;

    const body = document.createElement("p");
    body.textContent = post.body;

    card.append(heading, body);
    cardsGrid.appendChild(card);
  });
}

async function fetchPosts() {
  statusText.textContent = "Loading posts...";
  loadBtn.disabled = true;

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Request failed");
    }
    const data = await response.json();
    renderPosts(data);
    statusText.textContent = `Showing ${data.length} posts`;
  } catch (error) {
    statusText.textContent = "Could not load posts right now.";
  } finally {
    loadBtn.disabled = false;
  }
}

loadBtn.addEventListener("click", fetchPosts);