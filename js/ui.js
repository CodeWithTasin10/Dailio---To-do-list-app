// ui.js: builds and updates the HTML, nothing else..

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const formMessage = document.getElementById("form-message");
const countEl = document.getElementById("count");
const loadingEl = document.getElementById("status-loading");
const errorEl = document.getElementById("status-error");
const emptyEl = document.getElementById("status-empty");
const listEl = document.getElementById("todo-list");

export function showLoading() {
  loadingEl.hidden = false;
  errorEl.hidden = true;
  emptyEl.hidden = true;
  listEl.innerHTML = "";
  countEl.textContent = "";
}

export function showError(message) {
  loadingEl.hidden = true;
  emptyEl.hidden = true;
  listEl.innerHTML = "";
  countEl.textContent = "";
  errorEl.textContent = message;
  errorEl.hidden = false;
}

export function showFormMessage(message) {
  formMessage.textContent = message;
}

export function clearInput() {
  input.value = "";
  input.focus();
}


export function renderTodos(todos) {
  loadingEl.hidden = true;
  errorEl.hidden = true;
  emptyEl.hidden = todos.length !== 0;

  listEl.innerHTML = "";
  for (const todo of todos) {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.completed ? " completed" : "");

    const title = document.createElement("span");
    title.className = "todo-title";
    title.textContent = todo.title;

    const completeBtn = document.createElement("button");
    completeBtn.type = "button";
    completeBtn.className = "btn-complete";
    completeBtn.dataset.action = "toggle";
    completeBtn.dataset.id = todo.id;
    completeBtn.textContent = todo.completed ? "Undo" : "Complete";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.dataset.action = "delete";
    deleteBtn.dataset.id = todo.id;
    deleteBtn.textContent = "Delete";

    li.append(title, completeBtn, deleteBtn);
    listEl.appendChild(li);
  }

  const done = todos.filter((t) => t.completed).length;
  countEl.textContent = done + " of " + todos.length + " completed";
}


export function bindForm(onSubmit) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    onSubmit(input.value);
  });
}

export function bindList(onToggle, onDelete) {
  listEl.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const id = Number(button.dataset.id);
    if (button.dataset.action === "toggle") onToggle(id);
    if (button.dataset.action === "delete") onDelete(id);
  });
}
