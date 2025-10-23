async function getSortedPosts() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await response.json();
    return posts.sort((a, b) => b.title.length - a.title.length);
  } catch (error) {
    console.error('Ошибка при получении постов:', error);
  }
}

async function getSortedComments() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/comments');
    const comments = await response.json();
    return comments.sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    console.error('Ошибка при получении комментариев:', error);
  }
}

async function getFilteredUsers() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();
    return users.map(user => ({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone
    }));
  } catch (error) {
    console.error('Ошибка при получении пользователей:', error);
  }
}

async function getFalseyTodos() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos');
    const todos = await response.json();
    return todos.filter(todo => !todo.completed);
  } catch (error) {
    console.error('Ошибка при получении задач:', error);
  }
}

(async () => {
  console.log('2c.i — Async /posts:', await getSortedPosts());
  console.log('2c.ii — Async /comments:', await getSortedComments());
  console.log('2c.iii — Async /users:', await getFilteredUsers());
  console.log('2c.iv — Async /todos:', await getFalseyTodos());
})();