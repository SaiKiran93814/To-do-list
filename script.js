const taskNameInput = document.getElementById('task-name');
const taskDateInput = document.getElementById('task-date');
const taskPrioritySelect = document.getElementById('task-priority');
const addBtn = document.getElementById('add-btn');

const todayTasksList = document.getElementById('today-tasks');
const futureTasksList = document.getElementById('future-tasks');
const completedTasksList = document.getElementById('completed-tasks');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  todayTasksList.innerHTML = '';
  futureTasksList.innerHTML = '';
  completedTasksList.innerHTML = '';

  const today = new Date().toISOString().split('T')[0];

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    const taskNumber = document.createElement('div');
    const taskInfo = document.createElement('div');
    const taskActions = document.createElement('div');

    taskNumber.textContent = `${index + 1}.`;
    taskInfo.className = 'task-details';
    taskActions.className = 'task-buttons';

    taskInfo.innerHTML = `
      ${task.name} <br/>
      ${formatDate(task.date)} | Priority: ${capitalize(task.priority)}
    `;

    taskActions.innerHTML = `
      <button onclick="toggleComplete(${index})">${task.completed ? 'Undo' : '✓'}</button>
      <button onclick="deleteTask(${index})">🗑</button>
    `;

    li.appendChild(taskNumber);
    li.appendChild(taskInfo);
    li.appendChild(taskActions);

    if (task.completed) {
      li.classList.add('completed');
      completedTasksList.appendChild(li);
    } else if (task.date === today) {
      todayTasksList.appendChild(li);
    } else {
      futureTasksList.appendChild(li);
    }
  });
}

function formatDate(dateStr) {
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function addTask() {
  const name = taskNameInput.value.trim();
  const date = taskDateInput.value;
  const priority = taskPrioritySelect.value;

  if (!name || !date) {
    alert('Please enter both task name and deadline.');
    return;
  }

  const newTask = {
    name,
    date,
    priority,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  taskNameInput.value = '';
  taskDateInput.value = '';
  taskPrioritySelect.value = 'high';
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

addBtn.addEventListener('click', addTask);
renderTasks();
