const TIMETABLE_URL = "http://localhost:3005/timetable";
const daySelect = document.getElementById("day");
const schedule = document.getElementById("schedule");
const statusMessage = document.getElementById("status");

async function loadTimetable() {
  const selectedDay = daySelect.value;
  statusMessage.textContent = "Loading timetable...";
  schedule.replaceChildren();

  try {
    // Fetch only records for the selected weekday using the day query parameter.
    const response = await fetch(TIMETABLE_URL + "?day=" + encodeURIComponent(selectedDay));
    if (!response.ok) throw new Error("Could not fetch timetable");
    const classes = await response.json();

    if (classes.length === 0) {
      statusMessage.textContent = "No classes today.";
      return;
    }

    statusMessage.textContent = "";
    const table = document.createElement("table");
    const header = document.createElement("tr");
    ["Subject", "Faculty", "Time"].forEach(function (heading) {
      const th = document.createElement("th");
      th.textContent = heading;
      header.append(th);
    });
    table.append(header);

    classes.forEach(function (item) {
      const row = document.createElement("tr");
      [item.subject, item.faculty, item.time].forEach(function (value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });
      table.append(row);
    });
    schedule.append(table);
  } catch (error) {
    statusMessage.textContent = "Unable to load timetable. Check JSON Server.";
  }
}

daySelect.addEventListener("change", loadTimetable);
loadTimetable();
