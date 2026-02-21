document.addEventListener("DOMContentLoaded", function () {

    const taskForm = document.getElementById("taskForm");
    const taskInput = document.getElementById("taskInput");
    const filterButtons = document.querySelectorAll(".filters button");
    const darkModeToggle = document.getElementById("darkModeToggle");

    let tasks = loadTasks();
    let currentFilter = "All";

    renderTasks(tasks, currentFilter);

    taskForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const text = taskInput.value.trim();
        if (text === "") return;

        tasks.push({
            text: text,
            completed: false
        });

        saveTasks(tasks);
        taskInput.value = "";
        renderTasks(tasks, currentFilter);
    });

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            currentFilter = button.textContent;
            renderTasks(tasks, currentFilter);
        });
    });

    darkModeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });

});