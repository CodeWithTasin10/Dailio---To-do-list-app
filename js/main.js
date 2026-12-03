import { fetchTodos } from "./api.js";
import {
  showLoading,
  showError,
  showFormMessage,
  clearInput,
  renderTodos,
  bindForm,
  bindList,
} from "./ui.js";

let todos = [];
let nextId = 1;

const taskNames = [
  "Reading Harry Potter books",
  "Watching a React.js tutorial",
  "Practising JavaScript exercises",
  "Reviewing lecture notes",
];

function addTodo(rawTitle) {
  const title = rawTitle.trim();

  if (title === "") {
    showFormMessage("Please type a task title before adding.");
    return;
  }

  showFormMessage("");
  todos.push({ id: nextId++, title: title, completed: false });
  clearInput();
  renderTodos(todos);
}

function toggleTodo(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) todo.completed = !todo.completed;
  renderTodos(todos);
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  renderTodos(todos);
}

async function start() {
  bindForm(addTodo);
  bindList(toggleTodo, deleteTodo);
  showLoading();

  try {
    todos = await fetchTodos();
    todos = todos.map((todo, index) => ({
      ...todo,
      title: taskNames[index] || todo.title,
    }));

    nextId = todos.reduce((max, t) => Math.max(max, t.id), 0) + 1;
    renderTodos(todos);
  } catch (error) {
    console.error(error);
    showError("Sorry, the tasks could not be loaded. Check your internet connection and refresh the page.");
  }
}

start();