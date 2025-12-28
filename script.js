// Selecting elements
const taskInput = document.getElementById("task-input");
const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

// Load saved tasks when page loads
window.addEventListener("load", showListData);

// Add new task
taskForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const taskTitle = taskInput.value.trim();

    if (taskTitle === "") {
        alert("Please enter a task");
        return;
    }

    createTask(taskTitle);
    taskInput.value = "";
    saveListData();
});

// Create task item
function createTask(text) {
    const listItem = document.createElement("li");
    listItem.textContent = text;

    const deleteBtn = document.createElement("span");
    deleteBtn.innerHTML = "&times;";

    listItem.appendChild(deleteBtn);
    taskList.appendChild(listItem);
}

// Mark complete / delete (event delegation)
taskList.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveListData();
    }

    if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveListData();
    }
});

// Save tasks to localStorage
function saveListData() {
    localStorage.setItem("listItem", taskList.innerHTML);
}

// Load tasks from localStorage
function showListData() {
    taskList.innerHTML = localStorage.getItem("listItem") || "";
}
