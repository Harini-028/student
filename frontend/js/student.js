const api = "http://localhost:5000/students";
let allStudents = [];
let editId = null;

// LOAD STUDENTS
function loadStudents() {
  fetch(api)
    .then(res => res.json())
    .then(data => {
      // SORT FOR RANKING
      data.sort((a, b) => b.mark - a.mark);

      // ADD RANK
      data.forEach((s, index) => {
        s.rank = index + 1;
      });

      allStudents = data;
      displayStudents(data);
      showStats(data);
    })
    .catch(err => console.log(err));
}

// DISPLAY STUDENTS
function displayStudents(data) {
  const list = document.getElementById("studentList");
  list.innerHTML = "";

  data.forEach(student => {
    const mark = Number(student.mark);
    const attendance = Number(student.attendance);

    // PASS/FAIL
    const isPass = mark >= 40;
    const status = isPass
      ? '<span class="status pass">Pass</span>'
      : '<span class="status fail">Fail</span>';

    // ATTENDANCE WARNING
    const warn = attendance < 50
      ? '<span style="color:red;">Low</span>'
      : 'Good';

    // 🔥 AI PERFORMANCE STATUS
    const performance =
      mark >= 80 ? "Excellent" :
      mark >= 50 ? "Average" :
      "Needs Improvement";

    const perfColor =
      mark >= 80 ? "green" :
      mark >= 50 ? "orange" :
      "red";

    // 📊 PROGRESS BAR
    const progressBar = `
      <div style="background:#e5e7eb; border-radius:5px;">
        <div style="
          width:${mark}%;
          background:#2563eb;
          color:white;
          text-align:center;
          border-radius:5px;">
          ${mark}
        </div>
      </div>
    `;

    list.innerHTML += `
      <tr>
        <td>${student.rank}</td>
        <td>${student.name}</td>
        <td>${progressBar}</td>
        <td>${attendance}%</td>
        <td>${status}</td>
        <td style="color:${perfColor}">${performance}</td>
        <td>${warn}</td>
        <td>
          <button onclick="setEditStudent('${student._id}', '${student.name}', '${student.mark}', '${student.attendance}')">Edit</button>
          <button onclick="deleteStudent('${student._id}')">Delete</button>
          <button onclick="viewStudent('${student.name}', '${student.mark}', '${student.attendance}')">View</button>
        </td>
      </tr>
    `;
  });
}

// 📊 SHOW STATS + 🏆 TOP 3
function showStats(data) {
  let totalMarks = 0;
  let totalAttendance = 0;
  let passCount = 0;

  data.forEach(s => {
    totalMarks += Number(s.mark);
    totalAttendance += Number(s.attendance);
    if (s.mark >= 40) passCount++;
  });

  const avgMarks = (totalMarks / data.length || 0).toFixed(1);
  const avgAttendance = (totalAttendance / data.length || 0).toFixed(1);
  const passPercent = ((passCount / data.length) * 100 || 0).toFixed(1);

  // 🏆 TOP 3
  const top3 = data.slice(0, 3);

  document.getElementById("avgMarks").innerText = avgMarks;
  document.getElementById("avgAttendance").innerText = avgAttendance + "%";
  document.getElementById("passPercent").innerText = passPercent + "%";

  document.getElementById("topStudent").innerHTML = `
    🥇 ${top3[0]?.name || "-"} (${top3[0]?.mark || "-"})<br>
    🥈 ${top3[1]?.name || "-"} (${top3[1]?.mark || "-"})<br>
    🥉 ${top3[2]?.name || "-"} (${top3[2]?.mark || "-"})
  `;
}

// 🔍 SEARCH
function searchStudent() {
  const value = document.getElementById("search").value.toLowerCase();

  const filtered = allStudents.filter(student =>
    student.name.toLowerCase().includes(value)
  );

  displayStudents(filtered);
}

// 🔽 FILTER SYSTEM (NEW)
function filterStudents(type) {
  let filtered = allStudents;

  if (type === "pass") {
    filtered = allStudents.filter(s => s.mark >= 40);
  } else if (type === "fail") {
    filtered = allStudents.filter(s => s.mark < 40);
  } else if (type === "top") {
    filtered = allStudents.filter(s => s.mark >= 80);
  }

  displayStudents(filtered);
}

// 🔽 SORT MARKS
function sortMarks() {
  const sorted = [...allStudents].sort((a, b) => b.mark - a.mark);
  displayStudents(sorted);
}

// VIEW
function viewStudent(name, mark, attendance) {
  alert(`Name: ${name}\nMark: ${mark}\nAttendance: ${attendance}%`);
}

// ➕ ADD / UPDATE
function addOrUpdateStudent() {
  const name = document.getElementById("name").value;
  const mark = document.getElementById("mark").value;
  const attendance = document.getElementById("attendance").value;

  if (!name || !mark || !attendance) {
    alert("Please fill all fields");
    return;
  }

  const studentData = { name, mark, attendance };

  if (editId) {
    fetch(`${api}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(studentData)
    }).then(() => {
      clearForm();
      loadStudents();
    });
  } else {
    fetch(api, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(studentData)
    }).then(() => {
      clearForm();
      loadStudents();
    });
  }
}

// EDIT
function setEditStudent(id, name, mark, attendance) {
  document.getElementById("name").value = name;
  document.getElementById("mark").value = mark;
  document.getElementById("attendance").value = attendance;
  editId = id;
  document.getElementById("submitBtn").innerText = "Update Student";
}

// DELETE
function deleteStudent(id) {
  fetch(`${api}/${id}`, { method: "DELETE" })
    .then(() => loadStudents());
}

// CLEAR FORM
function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("mark").value = "";
  document.getElementById("attendance").value = "";
  editId = null;
  document.getElementById("submitBtn").innerText = "Add Student";
}

// 📥 CSV DOWNLOAD
function downloadCSV() {
  let csv = "Name,Mark,Attendance\n";

  allStudents.forEach(s => {
    csv += `${s.name},${s.mark},${s.attendance}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "students.csv";
  a.click();
}

// INITIAL LOAD
loadStudents();