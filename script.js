
// GET HTML ELEMENTS

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const emptyMessage = document.getElementById("emptyMessage");

const filterButtons = document.querySelectorAll(".filter-btn");


// LOAD SAVED TASKS

let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

let currentFilter = "all";


// SAVE TASKS

function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}


// UPDATE STATISTICS

function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;
}


// DISPLAY TASKS

function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(function(task) {
            return !task.completed;
        });
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(function(task) {
            return task.completed;
        });
    }


    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }


        // Checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            saveTasks();
            displayTasks();

        });


        // Task text

        const span = document.createElement("span");

        span.textContent = task.text;


        // Delete button

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();

        });


        // Add elements to list

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });


    // Empty message

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";


    updateStats();

}


// ADD NEW TASK

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }


    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };


    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    currentFilter = "all";

    updateFilterButtons();

    displayTasks();

}


// ADD BUTTON CLICK

addTaskBtn.addEventListener("click", addTask);


// ADD TASK USING ENTER KEY

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


// FILTER TASKS

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        updateFilterButtons();

        displayTasks();

    });

});


// UPDATE ACTIVE FILTER BUTTON

function updateFilterButtons() {

    filterButtons.forEach(function(button) {

        button.classList.toggle(
            "active",
            button.dataset.filter === currentFilter
        );

    });

}


// INITIAL DISPLAY

displayTasks();
