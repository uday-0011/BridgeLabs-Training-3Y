const API_URL = "http://localhost:3002/employees";
const employeeContainer = document.getElementById("employees");
const errorBox = document.getElementById("error");

// Fetch employee records with XMLHttpRequest.
function loadEmployees() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", API_URL);
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      renderEmployees(JSON.parse(xhr.responseText));
    } else {
      employeeContainer.textContent = "Could not load employees.";
    }
  };
  xhr.onerror = function () { employeeContainer.textContent = "Network error loading employees."; };
  xhr.send();
}

function renderEmployees(employees) {
  employeeContainer.replaceChildren();
  employees.forEach(function (employee) {
    const row = document.createElement("article");
    row.className = "employee";

    const label = document.createElement("span");
    label.textContent = employee.name + " — ";
    const status = document.createElement("strong");
    status.className = employee.status;
    status.textContent = employee.status.toUpperCase();
    label.append(status);

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = employee.status === "active" ? "Set Inactive" : "Set Active";
    button.addEventListener("click", function () { toggleStatus(employee, status, button); });

    row.append(label, button);
    employeeContainer.append(row);
  });
}

function toggleStatus(employee, statusElement, button) {
  const oldStatus = employee.status;
  const newStatus = oldStatus === "active" ? "inactive" : "active";

  // Optimistically update the UI, then roll it back if PATCH fails.
  employee.status = newStatus;
  updateStatusUI(statusElement, button, newStatus);
  errorBox.textContent = "";

  const xhr = new XMLHttpRequest();
  xhr.open("PATCH", API_URL + "/" + employee.id);
  xhr.setRequestHeader("Content-Type", "application/json");
  xhr.onload = function () {
    if (xhr.status < 200 || xhr.status >= 300) {
      employee.status = oldStatus;
      updateStatusUI(statusElement, button, oldStatus);
      errorBox.textContent = "Status update failed. The previous status was restored.";
    }
  };
  xhr.onerror = function () {
    employee.status = oldStatus;
    updateStatusUI(statusElement, button, oldStatus);
    errorBox.textContent = "Network error. The previous status was restored.";
  };
  xhr.send(JSON.stringify({ status: newStatus }));
}

function updateStatusUI(statusElement, button, status) {
  statusElement.textContent = status.toUpperCase();
  statusElement.className = status;
  button.textContent = status === "active" ? "Set Inactive" : "Set Active";
}

loadEmployees();
