function fetchComments(callback) {
  fetch('https://jsonplaceholder.typicode.com/comments')
    .then(response => response.json())
    .then(data => callback(data))
    .catch(error => console.error('Ошибка при получении комментариев:', error));
}

function sortCommentsByAuthorName(comments) {
  return comments.sort((a, b) => a.name.localeCompare(b.name));
}

function handleComments() {
  fetchComments(comments => {
    const sorted = sortCommentsByAuthorName(comments);
    console.log('2.ii — Отсортированные комментарии:', sorted);
  });
}

handleComments();