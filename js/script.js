document.addEventListener(DOMContentLoaded, () => {
    const taskInput = document.getElementById(taskInput);
    const addTaskBtn = document.getElementById(addTaskBtn);
    const taskList = document.getElementById(taskList);

    // Function to add a new task
    function addTask() {
        const taskText = taskInput.value.trim();

        if (taskText === "") {
            alert("Por favor, introduce una tarea.");
            return;
        }

        const listItem = document.createElement(li);
        listItem.textContent = taskText;

        const deleteButton = document.createElement(button);
        deleteButton.textContent = Eliminar;
        deleteButton.classList.add(delete-btn);
        deleteButton.onclick = () => {
            taskList.removeChild(listItem);
        };

        listItem.appendChild(deleteButton);
        taskList.appendChild(listItem);

        taskInput.value = ; // Clear the input field
        taskInput.focus(); // Keep focus on input after adding
    }

    // Add task on button click
    addTaskBtn.addEventListener(click, addTask);

    // Add task on Enter key press
    taskInput.addEventListener(keypress, (event) => {
        if (event.key === Enter) {
            addTask();
        }
    });
});
