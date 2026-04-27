const API_URL = "http://localhost:3000/tasks";
const taskList = document.getElementById("task-list");
const titleInput = document.getElementById("taskTitle");
const descInput = document.getElementById("taskDesc");
const form = document.getElementById("taskForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = titleInput.value;
  const description = descInput.value;

  const newTask = {
    title: title,
    description: description,
    completed: false,
  };
  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newTask),
  })
    .then((response) => response.json())
    .then(() => {
      fetchTasks();
      form.reset();
    });
});

function fetchTasks() {
  fetch(API_URL)
    .then((response) => response.json())
    .then((data) => {
      taskList.innerHTML = "";

      data.forEach((task) => {
        const taskItem = document.createElement("li");
        taskItem.textContent = task.title;
        taskList.appendChild(taskItem);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        taskItem.appendChild(deleteButton);

        const detailLink = document.createElement("a");
        detailLink.href = `task-detail.html?id=${task.id}`;
        detailLink.textContent = "Detail";
        taskItem.appendChild(detailLink);

        deleteButton.addEventListener("click", () => {
          fetch(`${API_URL}/${task.id}`, {
            method: "DELETE",
          }).then(() => {
            fetchTasks();
          });
        });
      });
    });
}

fetchTasks();
