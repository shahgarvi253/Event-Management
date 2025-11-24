/* ============================================================
   EVENT MANAGEMENT (ADD / EDIT / DELETE)
============================================================ */
let eventEditIndex = -1;

function loadEvents() {
  const list = document.getElementById("events-list");
  if (!list) return;

  const data = JSON.parse(localStorage.getItem("ems_events") || "[]");
  list.innerHTML = "";

  if (data.length === 0) {
    list.innerHTML = "<li class='muted'>No events added yet.</li>";
    return;
  }

  data.sort((a, b) => new Date(a.date + " " + (a.time || "00:00")) - new Date(b.date + " " + (b.time || "00:00")));

  data.forEach((ev, i) => {
    const li = document.createElement("li");
    li.className = "list-item";

    li.innerHTML = `
      <div>
        <strong>${ev.name}</strong><br>
        <span class="small muted">${ev.date}${ev.time ? " • " + ev.time : ""}</span>
        <div>${ev.desc || ""}</div>
      </div>
      <div class="actions">
        <button class="btn small" onclick="editEvent(${i})">Edit</button>
        <button class="btn small ghost" onclick="deleteEvent(${i})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}

function addEvent() {
  const name = document.getElementById("ev-name").value.trim();
  const date = document.getElementById("ev-date").value;
  const time = document.getElementById("ev-time").value;
  const desc = document.getElementById("ev-desc").value.trim();

  if (!name || !date) return alert("Please enter event title and date");

  const key = "ems_events";
  const data = JSON.parse(localStorage.getItem(key) || "[]");

  if (eventEditIndex >= 0) {
    data[eventEditIndex] = { name, date, time, desc };
    eventEditIndex = -1;
    document.getElementById("save-event").textContent = "Add Event";
  } else {
    data.push({ name, date, time, desc });
  }

  localStorage.setItem(key, JSON.stringify(data));

  document.getElementById("ev-name").value = "";
  document.getElementById("ev-date").value = "";
  document.getElementById("ev-time").value = "";
  document.getElementById("ev-desc").value = "";

  loadEvents();
}

function editEvent(i) {
  const data = JSON.parse(localStorage.getItem("ems_events") || "[]");
  const ev = data[i];

  document.getElementById("ev-name").value = ev.name;
  document.getElementById("ev-date").value = ev.date;
  document.getElementById("ev-time").value = ev.time || "";
  document.getElementById("ev-desc").value = ev.desc || "";

  eventEditIndex = i;
  document.getElementById("save-event").textContent = "Update Event";
}

function deleteEvent(i) {
  const data = JSON.parse(localStorage.getItem("ems_events") || "[]");

  if (!confirm("Delete this event?")) return;

  data.splice(i, 1);
  localStorage.setItem("ems_events", JSON.stringify(data));

  loadEvents();
}

function clearAllEvents() {
  if (!confirm("Clear all events?")) return;

  localStorage.removeItem("ems_events");
  loadEvents();
}

/* ============================================================
   TASK PLANNER (ADD / EDIT / DELETE)
============================================================ */
let taskEditIndex = -1;

function loadTasks() {
  const list = document.getElementById("tasks-list");
  if (!list) return;

  const data = JSON.parse(localStorage.getItem("ems_tasks") || "[]");
  list.innerHTML = "";

  if (data.length === 0) {
    list.innerHTML = "<li class='muted'>No tasks yet.</li>";
    return;
  }

  data.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = "list-item";

    li.innerHTML = `
      <div>
        <strong>${t.title}</strong>
        <div class="small muted">${t.date || "No date"} • ${t.priority}</div>
      </div>
      <div class="actions">
        <button class="btn small" onclick="editTask(${i})">Edit</button>
        <button class="btn small ghost" onclick="deleteTask(${i})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}

function addTask() {
  const title = document.getElementById("task-title").value.trim();
  const date = document.getElementById("task-date").value;
  const priority = document.getElementById("task-priority").value;

  if (!title) return alert("Enter a task title");

  const key = "ems_tasks";
  const data = JSON.parse(localStorage.getItem(key) || "[]");

  if (taskEditIndex >= 0) {
    data[taskEditIndex] = { title, date, priority };
    taskEditIndex = -1;
    document.getElementById("add-task").textContent = "Add Task";
  } else {
    data.push({ title, date, priority });
  }

  localStorage.setItem(key, JSON.stringify(data));

  document.getElementById("task-title").value = "";
  document.getElementById("task-date").value = "";
  document.getElementById("task-priority").value = "normal";

  loadTasks();
}

function editTask(i) {
  const data = JSON.parse(localStorage.getItem("ems_tasks") || "[]");
  const t = data[i];

  document.getElementById("task-title").value = t.title;
  document.getElementById("task-date").value = t.date || "";
  document.getElementById("task-priority").value = t.priority;

  taskEditIndex = i;
  document.getElementById("add-task").textContent = "Update Task";
}

function deleteTask(i) {
  const data = JSON.parse(localStorage.getItem("ems_tasks") || "[]");

  if (!confirm("Delete this task?")) return;

  data.splice(i, 1);
  localStorage.setItem("ems_tasks", JSON.stringify(data));

  loadTasks();
}

function clearTasks() {
  if (!confirm("Clear all tasks?")) return;

  localStorage.removeItem("ems_tasks");
  loadTasks();
}

/* ============================================================
   INVITATION CARD CREATOR
============================================================ */
function applyTemplateClass(name) {
  const preview = document.getElementById("card-preview");
  if (!preview) return;

  preview.className = "invitation-preview";
  preview.classList.add(name);
}

function updateCardPreview() {
  const title = document.getElementById("card-title")?.value || "You're invited!";
  const host = document.getElementById("card-host")?.value || "";
  const datetime = document.getElementById("card-datetime")?.value || "";
  const location = document.getElementById("card-location")?.value || "";
  const tpl = document.getElementById("template")?.value || "classic";

  document.getElementById("p-title").textContent = title;
  document.getElementById("p-host").textContent = host ? `Hosted by — ${host}` : "Hosted by — Host Name";
  document.getElementById("p-datetime").textContent = datetime || "Date • Time";
  document.getElementById("p-location").textContent = location || "Location details";

  applyTemplateClass(tpl);
}

function downloadCardPNG() {
  const preview = document.getElementById("card-preview");
  html2canvas(preview, { scale: 2 }).then(canvas => {
    const link = document.createElement("a");
    link.download = "invitation.png";
    link.href = canvas.toDataURL();
    link.click();
  });
}

/* ============================================================
   INITIALIZE ON PAGE LOAD
============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("save-event")) {
    document.getElementById("save-event").onclick = addEvent;
    document.getElementById("clear-all").onclick = clearAllEvents;
    loadEvents();
  }

  if (document.getElementById("add-task")) {
    document.getElementById("add-task").onclick = addTask;
    document.getElementById("clear-tasks").onclick = clearTasks;
    loadTasks();
  }

  if (document.getElementById("update-card")) {
    document.getElementById("update-card").onclick = updateCardPreview;
    document.getElementById("download-card").onclick = downloadCardPNG;

    ["card-title", "card-host", "card-datetime", "card-location", "template"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateCardPreview);
    });

    updateCardPreview();
  }
});
