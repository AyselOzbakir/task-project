const API_URL = "http://localhost:3000/tasks";

const params = new URLSearchParams(window.location.search);
const taskId = params.get("id");

const detailForm = document.getElementById("detailForm");
const titleInput = document.getElementById("detailTitle");
const descInput = document.getElementById("detailDesc");
const completedInput = document.getElementById("detailCompleted");

fetch(`${API_URL}/${taskId}`)
  .then((response) => response.json())
  .then((task) => {
    titleInput.value = task.title;
    descInput.value = task.description;
    completedInput.checked = task.completed;
  });

detailForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const updatedTask = {
    title: titleInput.value,
    description: descInput.value,
    completed: completedInput.checked,
  };

  fetch(`${API_URL}/${taskId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedTask),
  })
    .then((response) => response.json())
    .then(() => {
      alert("Task updated!");
      window.location.href = "tasks.html";
    });
});
