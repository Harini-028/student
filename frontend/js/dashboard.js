const api = "http://localhost:5000/students";

fetch(api)
  .then(res => res.json())
  .then(data => {

    // ✅ SORT FOR RANK
    data.sort((a, b) => b.mark - a.mark);

    let totalMarks = 0;
    let totalAttendance = 0;
    let passCount = 0;
    let failCount = 0;

    const names = [];
    const marks = [];
    const attendanceData = [];

    // ✅ SINGLE LOOP (NO DUPLICATES)
    data.forEach((student, index) => {
      const mark = Number(student.mark || 0);
      const attendance = Number(student.attendance || 0);

      totalMarks += mark;
      totalAttendance += attendance;

      // ✅ PASS / FAIL (ONLY ONCE)
      if (mark >= 40) {
        passCount++;
      } else {
        failCount++;
      }

      // ✅ SMART STATUS
      const status =
        mark >= 80 ? "Excellent" :
        mark >= 50 ? "Average" :
        "Needs Improvement";

      // ✅ RANK DISPLAY (console)
      console.log(student.name + " Rank: " + (index + 1) + " - " + status);

      names.push(student.name);
      marks.push(mark);
      attendanceData.push(attendance);
    });

    // ✅ CALCULATIONS (AFTER LOOP)
    const avgMarks = data.length
      ? (totalMarks / data.length).toFixed(2)
      : 0;

    const avgAttendance = data.length
      ? (totalAttendance / data.length).toFixed(2)
      : 0;

    const passPercent = data.length
      ? (passCount / data.length * 100).toFixed(1)
      : 0;

    // ✅ SET VALUES
    document.getElementById("totalStudents").innerText = data.length;
    document.getElementById("avgMarks").innerText = avgMarks;

    if (document.getElementById("avgMarksDisplay")) {
      document.getElementById("avgMarksDisplay").innerText = avgMarks;
    }

    document.getElementById("avgAttendance").innerText = avgAttendance + "%";
    document.getElementById("passCount").innerText = passCount;
    document.getElementById("failCount").innerText = failCount;
    document.getElementById("passPercent").innerText = passPercent + "%";

    // ✅ TOP STUDENT (RANK 1)
    if (data.length > 0) {
      document.getElementById("topStudent").innerText =
        `${data[0].name} (${data[0].mark}) - Rank 1 🥇`;
    }

    // ✅ ATTENDANCE GRAPH
    const ctx2 = document.getElementById("attendanceChart");
    if (ctx2) {
      new Chart(ctx2, {
        type: "line",
        data: {
          labels: names,
          datasets: [{
            label: "Attendance %",
            data: attendanceData,
            borderColor: "green",
            tension: 0.3
          }]
        }
      });
    }

    // ✅ MARKS BAR CHART
    const bar = document.getElementById("marksChart");
    if (bar) {
      new Chart(bar.getContext("2d"), {
        type: "bar",
        data: {
          labels: names,
          datasets: [{
            label: "Student Marks",
            data: marks,
            backgroundColor: "#2563eb"
          }]
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
              max: 100
            }
          }
        }
      });
    }

  })
  .catch(err => console.log(err));