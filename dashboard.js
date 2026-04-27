const API_URL = "http://localhost:3000/tasks";

fetch(API_URL)
  .then((response) => response.json())
  .then((data) => {
    const total = data.length;
    const completed = data.filter((task) => task.completed === true).length;
    const pending = data.filter((task) => task.completed === false).length;

    document.getElementById("total").textContent = total;
    document.getElementById("completed").textContent = completed;
    document.getElementById("pending").textContent = pending;
  });
