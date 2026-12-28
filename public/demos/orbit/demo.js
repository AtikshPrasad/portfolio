// Sample data for the Orbit demo. Orbit keeps everything on the device, so this fills its
// storage before the app starts; it is written again on every load, so changes vanish on reload.
(() => {
  // The app's router expects its own folder, not the file that serves it.
  if (location.pathname.endsWith("/index.html")) history.replaceState(null, "", location.pathname.slice(0, -10));
  const now = Date.now();
  const iso = (minutesAgo) => new Date(now - minutesAgo * 60000).toISOString();
  const week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const slot = (days, startTime, endTime) => days.map((day) => ({ day, startTime, endTime }));
  const classes = [
    ["Data Structures", "AB-1 204", slot(["Monday", "Wednesday", "Friday"], "09:00", "09:50")],
    ["Operating Systems", "AB-2 112", slot(["Tuesday", "Thursday"], "10:00", "11:30")],
    ["Discrete Mathematics", "AB-1 310", slot(week, "12:00", "12:50")],
    ["Database Lab", "Lab 3", slot(["Wednesday", "Saturday"], "14:00", "15:40")],
    ["Technical Writing", "LH-5", slot(["Monday", "Thursday", "Sunday"], "16:00", "16:50")],
  ].map(([subject, room, meetings], i) => ({ id: `demo-class-${i}`, subject, room, meetings, createdAt: iso(20000 - i) }));
  const tasks = [
    ["Finish OS lab report", "Page replacement: FIFO vs LRU, with the graphs", false],
    ["Revise graph algorithms", "BFS, DFS and Dijkstra before Friday's quiz", false],
    ["Submit DBMS assignment 3", "Normalise the library schema to 3NF", false],
    ["Read chapter 6 for Discrete Maths", "", true],
    ["Email club members about Saturday", "", true],
  ].map(([title, notes, completed], i) => ({ id: `demo-task-${i}`, title, notes, completed, createdAt: iso(3000 - i * 200) }));
  const sessions = [[0, 25, 25, 26 * 60], [1, 50, 50, 22 * 60], [3, 25, 18, 4 * 60], [1, 25, 25, 90]].map(([t, planned, done, ago], i) => ({
    id: `demo-focus-${i}`, taskId: tasks[t].id, taskTitle: tasks[t].title, plannedMinutes: planned, completedMinutes: done,
    startedAt: iso(ago), endedAt: iso(ago - done), status: done === planned ? "completed" : "cancelled",
  }));
  const save = (key, state) => localStorage.setItem(key, JSON.stringify({ state, version: 0 }));
  save("orbit-schedule-storage-v2", { classes });
  save("orbit-task-storage", { tasks });
  save("orbit-focus-storage-v1", { activeSession: null, sessions });
})();
