const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* ---------- SAVE TO LOCAL STORAGE ---------- */
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* ---------- RENDER TASKS ---------- */
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";
        li.innerHTML = `
            <span>${task.text}</span>
            <button class="delete-btn">✖</button>
        `;

        /* TOGGLE COMPLETE */
        li.querySelector("span").addEventListener("click", () => {
            toggleTask(index);
        });

        /* DELETE TASK */
        li.querySelector(".delete-btn").addEventListener("click", () => {
            deleteTask(index);
        });

        taskList.appendChild(li);
    });
}

/* ---------- ADD TASK ---------- */
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({ text, completed: false });
    saveTasks();
    renderTasks();

    taskInput.value = "";
}

/* ---------- TOGGLE TASK ---------- */
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

/* ---------- DELETE TASK ---------- */
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

/* ---------- ADD TASK WITH ENTER KEY ---------- */
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

/* ---------- INITIAL LOAD ---------- */
renderTasks();

