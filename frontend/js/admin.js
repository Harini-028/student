const api = "http://localhost:5000/students";

let editId = null;

// LOAD STUDENTS
function loadStudents() {
  fetch(api)
    .then(res => res.json())
    .then(data => {
      const table = document.getElementById("tableBody");
      table.innerHTML = "";

      data.forEach(s => {
        const row = document.createElement("tr");

        row.innerHTML = `
          <td>${s.name}</td>
          <td>${s.mark}</td>
          <td>${s.attendance}%</td>
          <td>
            <button onclick="editStudent('${s._id}','${s.name}','${s.mark}','${s.attendance}')">Edit</button>
            <button class="delete-btn" onclick="deleteStudent('${s._id}')">Delete</button>
          </td>
        `;

        table.appendChild(row);
      });
    });
}

// ADD OR UPDATE
function addStudent() {
  const name = document.getElementById("name").value;
  const mark = document.getElementById("mark").value;
  const attendance = document.getElementById("attendance").value;

  if (!name || !mark || !attendance) {
    alert("Enter all fields");
    return;
  }

  // UPDATE
  if (editId) {
    fetch(`${api}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, mark, attendance })
    }).then(() => {
      editId = null;
      clearFields();
      loadStudents();
    });

  } else {
    // ADD
    fetch(api, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, mark, attendance })
    }).then(() => {
      clearFields();
      loadStudents();
    });
  }
}

// EDIT BUTTON CLICK
function editStudent(id, name, mark, attendance) {
  document.getElementById("name").value = name;
  document.getElementById("mark").value = mark;
  document.getElementById("attendance").value = attendance;

  editId = id;
}

// DELETE
function deleteStudent(id) {
  fetch(`${api}/${id}`, {
    method: "DELETE"
  }).then(() => loadStudents());
}

// CLEAR INPUT
function clearFields() {
  document.getElementById("name").value = "";
  document.getElementById("mark").value = "";
  document.getElementById("attendance").value = "";
}

// START
loadStudents();