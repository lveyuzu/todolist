// To-Do List App
// Each feature is built on its own branch and merged with a pull request.

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const countEl = document.getElementById('todo-count');
const filterButtons = document.querySelectorAll('.filter');
const clearBtn = document.getElementById('clear-done');

const STORAGE_KEY = 'todos';

let todos = loadTodos();
let currentFilter = 'all';

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function render() {
  saveTodos();
  list.innerHTML = '';

  const visible = todos.filter((todo) => {
    if (currentFilter === 'active') return !todo.done;
    if (currentFilter === 'done') return todo.done;
    return true;
  });

  visible.forEach((todo) => {
    const li = document.createElement('li');
    li.className = todo.done ? 'todo-item done' : 'todo-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.done;
    checkbox.addEventListener('change', () => toggleTodo(todo.id));

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;
    text.title = 'Double-click to edit';
    text.addEventListener('dblclick', () => startEdit(li, text, todo));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '✕';
    deleteBtn.title = 'Delete task';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });

  updateCount();
}

function updateCount() {
  const left = todos.filter((todo) => !todo.done).length;
  countEl.textContent = `${left} ${left === 1 ? 'task' : 'tasks'} left`;
}

function toggleTodo(id) {
  const todo = todos.find((t) => t.id === id);
  todo.done = !todo.done;
  render();
}

function startEdit(li, text, todo) {
  const editInput = document.createElement('input');
  editInput.type = 'text';
  editInput.className = 'edit-input';
  editInput.value = todo.text;
  li.replaceChild(editInput, text);
  editInput.focus();
  editInput.select();

  let finished = false;
  const finish = (save) => {
    if (finished) return;
    finished = true;
    const newText = editInput.value.trim();
    if (save && newText !== '') todo.text = newText; // empty edit keeps the old text
    render();
  };

  editInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') finish(true);
    if (event.key === 'Escape') finish(false);
  });
  editInput.addEventListener('blur', () => finish(true));
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  render();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (text === '') return; // ignore empty tasks

  todos.push({ id: Date.now(), text, done: false });
  input.value = '';
  input.focus();
  render();
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle('active', b === btn));
    render();
  });
});

clearBtn.addEventListener('click', () => {
  todos = todos.filter((todo) => !todo.done);
  render();
});

// Show saved tasks when the page loads
render();
