function fetchTodos() {
  return fetch('https://jsonplaceholder.typicode.com/todos')
    .then(response => response.json())
    .then(data => data.filter(todo => !todo.completed))
    .catch(error => console.error('Ошибка при получении задач:', error));
}

fetchTodos().then(filteredTodos => {
  console.log('2b.ii — Задачи со статусом falsey:', filteredTodos);
});