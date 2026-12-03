// api.js: talks to the API, nothing else..

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=4";

export async function fetchTodos() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Request failed with status " + response.status);
  }
  return await response.json();
}
