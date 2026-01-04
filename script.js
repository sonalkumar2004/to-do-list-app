let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priority");
const taskList = document.getElementById("taskList");
const themeBtn = document.getElementById("themeBtn");
const filterButtons = document.querySelectorAll(".filters button");

taskForm.addEventListener("submit", e => {
  e.preventDefault();

  tasks.push({
    id: Date.now(),
    text: taskInput.value,
    priority: priorityInput.value,
    completed: false
  });

  taskInput.value = "";
  save();
});

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.filter;
    render();
  });
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

function render() {
  taskList.innerHTML = "";

  tasks
    .filter(task =>
      filter === "all" ||
      (filter === "active" && !task.completed) ||
      (filter === "completed" && task.completed)
    )
    .forEach(task => {
      const li = document.createElement("li");
      li.className = task.completed ? "completed" : "";

      li.innerHTML = `
        <span onclick="toggleTask(${task.id})">
          ${task.text} <small>(${task.priority})</small>
        </span>
        <div class="actions">
          <button class="edit" onclick="editTask(${task.id})">✏</button>
          <button class="delete" onclick="deleteTask(${task.id})">🗑</button>
        </div>
      `;

      taskList.appendChild(li);
    });
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  save();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  save();
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);
  const newText = prompt("Edit task", task.text);
  if (newText) {
    task.text = newText;
    save();
  }
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

render();
