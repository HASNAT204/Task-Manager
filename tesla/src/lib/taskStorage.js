import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "tasks.json");

// Initialize storage file if it doesn't exist
function initStorage() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
  }
}

// Read all tasks
export function getTasks() {
  initStorage();
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(data);
}

// Save tasks
function saveTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

// Create a new task
export function createTask(taskData) {
  const tasks = getTasks();
  const newTask = {
    id: Date.now().toString(),
    title: taskData.title,
    description: taskData.description || "",
    status: taskData.status || "todo",
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  saveTasks(tasks);
  return newTask;
}

// Get task by ID
export function getTaskById(id) {
  const tasks = getTasks();
  return tasks.find((task) => task.id === id);
}

// Update a task
export function updateTask(id, updates) {
  const tasks = getTasks();
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return null;
  }

  tasks[index] = {
    ...tasks[index],
    ...updates,
    id: tasks[index].id, // Ensure ID doesn't change
    createdAt: tasks[index].createdAt, // Ensure createdAt doesn't change
  };

  saveTasks(tasks);
  return tasks[index];
}

// Delete a task
export function deleteTask(id) {
  const tasks = getTasks();
  const filteredTasks = tasks.filter((task) => task.id !== id);

  if (tasks.length === filteredTasks.length) {
    return false; // Task not found
  }

  saveTasks(filteredTasks);
  return true;
}
