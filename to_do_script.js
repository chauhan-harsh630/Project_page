
const taskInput = document.getElementById("task");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return alert("Please enter a task");

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "✖";
    delBtn.className = "delete-btn";
    delBtn.onclick = e => {
        e.stopPropagation();
        li.remove();
    };

    li.append(span, delBtn);
    li.onclick = () => li.classList.toggle("completed");
    taskList.appendChild(li);

    taskInput.value = "";
}

addBtn.onclick = addTask;
taskInput.addEventListener("keypress", e => {
    if (e.key === "Enter") addTask();
});
