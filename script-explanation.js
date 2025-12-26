// Selects the HTML element where the author cards will be injected
const authorContainer = document.getElementById("author-container");
// Selects the button that the user will click to load more authors
const loadMoreBtn = document.getElementById("load-more-btn");

// Sets the starting point for the data slice (first author)
let startingIndex = 0;
// Sets the ending point for the data slice (shows 8 authors at a time)
let endingIndex = 8;
// Initializes an empty array to store the full list of authors from the API
let authorDataArr = [];

// Requests the author data from the FreeCodeCamp CDN
fetch("https://cdn.freecodecamp.org/curriculum/news-author-page/authors.json")
  // Converts the raw server response into a JavaScript object (JSON)
  .then((res) => res.json())
  // Takes the converted data and processes it
  .then((data) => {
    // Stores the complete list of authors in our global array
    authorDataArr = data;
    // Displays the first "slice" of authors (from index 0 to 8)
    displayAuthors(authorDataArr.slice(startingIndex, endingIndex));
  })
  // If the fetch fails (e.g., no internet), display an error message in the UI
  .catch((err) => {
    authorContainer.innerHTML =
      '<p class="error-msg">There was an error loading the authors</p>';
  });

// Defines what happens when the "Load More" button is clicked
const fetchMoreAuthors = () => {
  // Increments the window of data by 8 to get the next set
  startingIndex += 8;
  endingIndex += 8;

  // Slices the next 8 authors from the main array and passes them to the display function
  displayAuthors(authorDataArr.slice(startingIndex, endingIndex));

  // Checks if we have reached the end of the data list
  if (authorDataArr.length <= endingIndex) {
    // Disables the button so it can't be clicked anymore
    loadMoreBtn.disabled = true;
    // Changes the mouse cursor to show the button is inactive
    loadMoreBtn.style.cursor = "not-allowed";
    // Updates the button text to inform the user no more data exists
    loadMoreBtn.textContent = "No more data to load";
  }
};

// Function to loop through the provided authors and turn them into HTML
const displayAuthors = (authors) => {
  // Uses forEach to go through every author object in the current slice
  // Uses "destructuring" ({ author, image... }) to extract properties directly
  authors.forEach(({ author, image, url, bio }, index) => {
    // Appends (adds) a new HTML string to the container for every author
    authorContainer.innerHTML += `
    <div id="${index}" class="user-card">
      <h2 class="author-name">${author}</h2>
      <img class="user-img" src="${image}" alt="${author} avatar">
      <div class="purple-divider"></div>
      <p class="bio">${
        // Ternary operator: if bio is > 50 chars, cut it and add "...", otherwise show full bio
        bio.length > 50 ? bio.slice(0, 50) + "..." : bio
      }</p>
      <a class="author-link" href="${url}" target="_blank">${author} author page</a>
    </div>
  `;
  });
};

// Listens for a click on the "Load More" button and triggers the fetchMoreAuthors function
loadMoreBtn.addEventListener("click", fetchMoreAuthors);
