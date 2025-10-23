function fetchUsers() {
  return fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(data => data.map(user => ({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone
    })))
    .catch(error => console.error('Ошибка при получении пользователей:', error));
}

fetchUsers().then(filteredUsers => {
  console.log('2b.i — Отфильтрованные пользователи:', filteredUsers);
});