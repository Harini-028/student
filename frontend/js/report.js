fetch("http://localhost:5000/students")
  .then(res => res.json())
  .then(data => {
    const list = document.getElementById("reportList");
    list.innerHTML = "";
    function downloadPDF() {
  const element = document.querySelector(".table-box");

  html2pdf()
    .from(element)
    .save("Student_Report.pdf");
}
    data.forEach(student => {
      const status = Number(student.mark) >= 40
        ? '<span class="status pass">Pass</span>'
        : '<span class="status fail">Fail</span>';

      list.innerHTML += `
        <tr>
          <td>${student.name}</td>
          <td>${student.mark}</td>
          <td>${student.attendance}%</td>
          <td>${status}</td>
        </tr>
      `;
    });
  })
  .catch(err => console.log(err));