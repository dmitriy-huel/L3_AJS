function fetchPosts(callback) {
  fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(data => callback(data))
    .catch(error => console.error('Ошибка при получении постов:', error));
}

function sortPostsByTitleLength(posts) {
  return posts.sort((a, b) => b.title.length - a.title.length);
}

function handlePosts() {
  fetchPosts(posts => {
    const sorted = sortPostsByTitleLength(posts);
    console.log('2a.i — Отсортированные посты:', sorted);
  });
}

handlePosts();