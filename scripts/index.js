const API_URI = "https://jsonplaceholder.typicode.com/posts";
let POST_DATA = [];
let currentPostIndex = 0;

function init() {
  loadPostList();
  document.getElementById("loadMoreButton").addEventListener("click", loadNextPosts)
}

function loadPostList() {
  fetch(API_URI)
    .then((response) => response.json())
    .then(function (data){      
      POST_DATA = data;
      displayPostList();
    })
}

function displayPostList() {
  const currentVisiblePosts = POST_DATA.slice(currentPostIndex, currentPostIndex + 10);
  currentVisiblePosts.forEach(postElement => {
    displayPost(postElement)
  });
}

function displayPost(postElement = {}) {
  const htmlElement = `
    <div class="post">
      <h2>${postElement.title}</h2>
      <p>${postElement.body}</p>
    </div>
  `;
  const containerElement = document.getElementById("container");
  containerElement.insertAdjacentHTML("beforeend", htmlElement);
}

function loadNextPosts() {
  console.log("loading")
  currentPostIndex += 10;
  displayPostList();
}


// Endless scrolling
let scrollPos;

console.log(window.innerHeight);

window.addEventListener("scroll", function(){
  
  console.log(document.documentElement.scrollHeight); //this line of code tells us how big the scrollable distance is on the screen, this depends on how big the vivisble screen is. Therefor this line HAS to be inside the event listener; to know how much of the screen is visble atm
  // console.log(window.scrollY);
  scrollPos = window.scrollY;
  // console.log(scrollPos); //this must be inside the evenlistener because the variable hasnt any value oustide of it

  if (scrollPos + window.innerHeight == document.documentElement.scrollHeight) {
    loadNextPosts();
  }

  /*
  window.scrollY == how much we've scrolled
  window.innerHeight == the size of what we can see on the screen
  document.documentElement.scrollHeight == how far we can scroll on the screen.
    the more we load on the screen the bigger the scrollHeight becomes (obviously)
  */
});


init();