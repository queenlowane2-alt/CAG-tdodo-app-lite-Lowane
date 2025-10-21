const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

function addTask() {
  const v = input.value.trim();
  if (!v) return;
  const li = document.createElement('li');
  li.className = 'todo-item';
  // checkbox to toggle completion
  const cb = document.createElement('input');
  cb.type = 'checkbox';
  cb.className = 'toggle';
  cb.setAttribute('aria-label', 'Toggle complete');
  li.appendChild(cb);
  const text = document.createElement('div');
  text.className = 'todo-text';
  text.textContent = v;
  li.appendChild(text);
  list.appendChild(li);
  input.value = '';
  input.focus();
}

const form = document.getElementById('todo-form');
form.addEventListener('submit', (e) => { e.preventDefault(); addTask(); });
addBtn.addEventListener('click', addTask);

// delegated handler for toggling completed state
list.addEventListener('change', (e) => {
  const t = e.target;
  if (t && t.matches('input.toggle')) {
    const li = t.closest('li');
    if (li) li.classList.toggle('completed', t.checked);
  }
});

// add default item "Lowane" on initial load
window.addEventListener('DOMContentLoaded', () => {
  if (!list.children.length) {
    input.value = 'Lowane';
    addTask();
  }
});
