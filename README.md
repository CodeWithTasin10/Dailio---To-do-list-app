# Dailio---To-do-list-app
Software Development mini-project - To do list app

# To-Do Application

A to-do app (HTML, CSS, plain JavaScript) that loads tasks from an API and lets you add, complete and delete them. Changes live in memory only; a refresh reloads from the API.

**API used:** https://jsonplaceholder.typicode.com/todos?_limit=10

- `js/api.js`: talks to the API (fetches the tasks). Nothing else.
- `js/ui.js`: builds and updates the HTML (list, count, loading/error/empty states, messages). Nothing else.
- `js/main.js`: the only file that connects the other two; holds the task data and the add/complete/delete logic.

Run it with Live Server in VS Code (ES modules do not work on `file://`).
