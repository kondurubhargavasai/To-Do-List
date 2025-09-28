
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const filterButtons = document.querySelectorAll(".filters button");
const searchInput = document.getElementById("search");
const toggleThemeBtn = document.getElementById("toggle-theme");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";


function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


function renderTasks() {
  taskList.innerHTML = "";
  let filteredTasks = tasks.filter(t => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  let searchText = searchInput.value.toLowerCase();
  filteredTasks = filteredTasks.filter(t => t.text.toLowerCase().includes(searchText));

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = task.text;
    span.contentEditable = task.editing || false;
    span.addEventListener("blur", () => {
      task.text = span.textContent.trim();
      task.editing = false;
      saveTasks();
      renderTasks();
    });

    
    const completeBtn = document.createElement("input");
    completeBtn.type = "checkbox";
    completeBtn.checked = task.completed;
    completeBtn.addEventListener("change", () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    });

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit");
    editBtn.addEventListener("click", () => {
      task.editing = true;
      saveTasks();
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete");
    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

  
    if (filter === "pending") {
      const completeNowBtn = document.createElement("button");
      completeNowBtn.textContent = "✔ Complete";
      completeNowBtn.classList.add("complete-now");
      completeNowBtn.addEventListener("click", () => {
        task.completed = true;
        saveTasks();
        renderTasks();
      });
      li.appendChild(span);
      li.appendChild(completeNowBtn);
      li.appendChild(editBtn);
      li.appendChild(deleteBtn);
    } else {
      li.appendChild(completeBtn);
      li.appendChild(span);
      li.appendChild(editBtn);
      li.appendChild(deleteBtn);
    }

    taskList.appendChild(li);
  });
}


addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text) {
    tasks.push({ text, completed: false, editing: false });
    taskInput.value = "";
    saveTasks();
    renderTasks();
  }
});


taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTaskBtn.click();
});


filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.filter;
    renderTasks();
  });
});


searchInput.addEventListener("input", renderTasks);


toggleThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleThemeBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});


renderTasks();
