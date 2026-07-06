// ==============================
// DOM ELEMENTS
// ==============================

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// ==============================
// SAVE TASKS
// ==============================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ==============================
// UPDATE TASK COUNT
// ==============================

function updateTaskCount() {
    taskCount.textContent = tasks.length;
}

// ==============================
// DISPLAY TASKS
// ==============================

function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if (filteredTasks.length === 0) {

        taskList.innerHTML =
            '<p class="empty">No tasks found.</p>';

        updateTaskCount();

        return;
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = task.completed ? "task completed" : "task";

        li.dataset.id = task.id;

        li.innerHTML = `

            <div class="task-left">

                <input
                    type="checkbox"
                    class="complete-checkbox"
                    ${task.completed ? "checked" : ""}>

                <span>${task.text}</span>

            </div>

            <div class="actions">

                <button class="edit-btn">
                    Edit
                </button>

                <button class="delete-btn">
                    Delete
                </button>

            </div>

        `;

        taskList.appendChild(li);

    });

    updateTaskCount();

}

// ==============================
// ADD TASK
// ==============================

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;

    }

    tasks.push({

        id: Date.now(),

        text: text,

        completed: false

    });

    saveTasks();

    displayTasks();

    taskInput.value = "";

}

// ==============================
// ADD BUTTON
// ==============================

addTaskBtn.addEventListener("click", addTask);

// ==============================
// ENTER KEY
// ==============================

taskInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        addTask();

    }

});

// ==============================
// EVENT DELEGATION
// ==============================

taskList.addEventListener("click", function(e){

    const item = e.target.closest(".task");

    if(!item) return;

    const id = Number(item.dataset.id);

    // DELETE

    if(e.target.classList.contains("delete-btn")){

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();

        displayTasks();

    }

    // EDIT

    if(e.target.classList.contains("edit-btn")){

        const task = tasks.find(task => task.id === id);

        const newText = prompt("Edit Task", task.text);

        if(newText !== null && newText.trim() !== ""){

            task.text = newText.trim();

            saveTasks();

            displayTasks();

        }

    }

});

// ==============================
// COMPLETE TASK
// ==============================

taskList.addEventListener("change", function(e){

    if(e.target.classList.contains("complete-checkbox")){

        const item = e.target.closest(".task");

        const id = Number(item.dataset.id);

        const task = tasks.find(task => task.id === id);

        task.completed = e.target.checked;

        saveTasks();

        displayTasks();

    }

});

// ==============================
// FILTER BUTTONS
// ==============================

filterButtons.forEach(button=>{

    button.addEventListener("click",function(){

        filterButtons.forEach(btn=>btn.classList.remove("active"));

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        displayTasks();

    });

});

// ==============================
// INITIAL LOAD
// ==============================

displayTasks();