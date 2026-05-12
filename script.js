const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const priority = document.getElementById("priority");
const search = document.getElementById("search");
const darkBtn = document.getElementById("darkBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {

    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    document.getElementById("totalTasks").innerText = total;
    document.getElementById("completedTasks").innerText = completed;
    document.getElementById("pendingTasks").innerText = pending;

    const progress = total ? (completed / total) * 100 : 0;

    document.getElementById("progressBar").style.width = progress + "%";
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        // Filter Logic
        if (
            (currentFilter === "completed" && !task.completed) ||
            (currentFilter === "pending" && task.completed)
        ) {
            return;
        }

        // Search Logic
        if (
            !task.text.toLowerCase().includes(search.value.toLowerCase())
        ) {
            return;
        }

        const li = document.createElement("li");

        li.className = `task ${task.completed ? "completed" : ""}`;

        li.innerHTML = `
        <div class="left">

            <input 
                type="checkbox"
                ${task.completed ? "checked" : ""}
                onchange="toggleTask(${index})"
            >

            <div>
                <div class="task-text">${task.text}</div>
                <small>${task.date}</small>
            </div>

            <span class="priority ${task.priority.toLowerCase()}">
                ${task.priority}
            </span>

        </div>

        <div class="actions">

            <button class="editBtn" onclick="editTask(${index})">
                Edit
            </button>

            <button class="deleteBtn" onclick="deleteTask(${index})">
                Delete
            </button>

        </div>
        `;

        taskList.appendChild(li);
    });

    updateStats();
    saveTasks();
}

addBtn.addEventListener("click", () => {

    if (taskInput.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    const task = {
        text: taskInput.value,
        priority: priority.value,
        completed: false,
        date: new Date().toLocaleString()
    };

    tasks.push(task);

    taskInput.value = "";

    renderTasks();
});

function deleteTask(index) {

    tasks.splice(index, 1);

    renderTasks();
}

function toggleTask(index) {

    tasks[index].completed = !tasks[index].completed;

    renderTasks();
}

function editTask(index) {

    const newTask = prompt("Edit Task", tasks[index].text);

    if (newTask !== null && newTask.trim() !== "") {

        tasks[index].text = newTask;

        renderTasks();
    }
}

function filterTasks(type) {

    currentFilter = type;

    renderTasks();
}

search.addEventListener("input", renderTasks);

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        darkBtn.innerHTML = "☀️";
    } else {
        darkBtn.innerHTML = "🌙";
    }
});

renderTasks();