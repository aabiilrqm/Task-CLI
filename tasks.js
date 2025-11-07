const fs = require("fs").promises;
const path = require("path");

const filePath = path.resolve(__dirname, "tasks.json");

async function loadTasks() {
  try {
    const data = await fs.readFile(filePath, "utf8");
    return JSON.parse(data || "[]");
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

async function saveTasks(tasks) {
  await fs.writeFile(filePath, JSON.stringify(tasks, null, 2), "utf8");
}

async function addTask(text) {
  const tasks = await loadTasks();
  const id = tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  const task = { id, text, done: false };
  tasks.push(task);
  await saveTasks(tasks);
  return task;
}

async function listTasks() {
  return await loadTasks();
}

async function markDone(id) {
  const tasks = await loadTasks();
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) throw new Error("Task not found");
  tasks[idx].done = true;
  await saveTasks(tasks);
  return tasks[idx];
}

async function removeTask(id) {
  const tasks = await loadTasks();
  const filtered = tasks.filter((t) => t.id !== id);
  if (filtered.length === tasks.length) throw new Error("Task not found");
  await saveTasks(filtered);
  return;
}

module.exports = { addTask, listTasks, markDone, removeTask };

