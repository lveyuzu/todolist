// To-Do List App
// Each feature is built on its own branch and merged with a pull request.

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

let todos = [];

function render() {
  list.innerHTML = '';

  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;

    li.appendChild(text);
    list.appendChild(li);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  todos.push({ id: Date.now(), text: input.value, done: false });
  render();
});
