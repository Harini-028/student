const api = "http://localhost:5000/subjects";

const units = [
  {
    title: "UNIT I – Introduction, Basic Data Types",
    content: `
      • Introduction to NoSQL and MongoDB <br>
      • Installation of MongoDB and GUI <br><br>

      <b>Basic Data Types:</b><br>
      • Documents, Collections, Dynamic Schemas <br>
      • Mongo Shell, Mongo Server and Client <br>
      • Data Types, Embedded Documents <br>
      • Configuration file for Mongo <br><br>

      <b>Creating, Updating, Deleting:</b><br>
      • Inserting and Saving Documents <br>
      • Batch Insert, Insert Validation <br>
      • Removing Documents <br>
      • Updating Documents, Replacement <br>
      • Using Modifiers, Upserts <br>
      • Updating Multiple Documents <br>
      • Returning Updated Documents
    `
  },

  {
    title: "UNIT II – Query",
    content: `
      • Introduction to find() <br>
      • Query Criteria, Query Conditionals <br>
      • Conditional Semantics <br>
      • Type-Specific Queries <br>
      • Regular Expressions <br>
      • Querying Arrays <br>
      • Embedded Documents Queries <br>
      • Cursors, Limits, Skips <br>
      • Advanced Query Options <br>
      • Consistent Results <br>
      • Immortal Cursors
    `
  },

  {
    title: "UNIT III – Index & Collections",
    content: `
      • Introduction to Indexing <br>
      • Compound Indexes <br>
      • Indexing Objects and Arrays <br>
      • Index Cardinality <br>
      • explain() and hint() <br>
      • Query Optimizer <br>
      • Index Administration <br>
      • Changing Indexes <br><br>

      <b>Special Collections:</b><br>
      • Capped Collections <br>
      • Geospatial Indexing <br><br>

      <b>GridFS:</b><br>
      • Storing Files with GridFS <br>
      • mongofiles <br>
      • Drivers with GridFS
    `
  },

  {
    title: "UNIT IV – Aggregation & Replication",
    content: `
      • Aggregation Framework <br>
      • Pipeline Operations <br>
      • $match, $project, $group <br>
      • $unwind, $sort, $limit, $skip <br>
      • Using Pipelines <br>
      • MapReduce <br>
      • Aggregation Command <br><br>

      <b>Replication:</b><br>
      • Introduction to Replication <br>
      • Configuring Replica Set <br>
      • Networking <br>
      • Elections <br>
      • Member Configuration <br>
      • Election Arbiters <br>
      • Priority <br>
      • Heartbeats
    `
  },

  {
    title: "UNIT V – Sharding",
    content: `
      • Introduction to Sharding <br>
      • Config Servers <br>
      • mongos Process <br>
      • Adding Shards <br>
      • Shard Keys <br>
      • Hashed Shard Keys <br>
      • GridFS Sharding <br>
      • Shard Key Rules <br>
      • Guidelines
    `
  }
];

// 🎯 DISPLAY UNITS
const unitDiv = document.getElementById("unitDetails");

if (unitDiv) {
  unitDiv.innerHTML = "";

  units.forEach((unit, index) => {
    unitDiv.innerHTML += `
      <div class="unit-card">
        <h3>${unit.title}</h3>
        <p>${unit.content}</p>

        <!-- Upload -->
        <input type="file" id="file${index}" accept=".pdf,.ppt,.pptx">
        <button onclick="uploadFile(${index}, '${unit.title}')">
          Upload PDF/PPT
        </button>

        <!-- File link -->
        <div id="fileLink${index}" style="margin-top:10px;"></div>
      </div>
    `;
  });
}

// 🚀 UPLOAD FUNCTION
async function uploadFile(index, title) {
  const fileInput = document.getElementById(`file${index}`);
  const file = fileInput.files[0];

  if (!file) {
    alert("Please select a file");
    return;
  }

  const formData = new FormData();
  formData.append("subjectName", title);
  formData.append("subjectCode", "UNIT-" + index);
  formData.append("subjectFile", file);

  try {
    const res = await fetch(api, {
      method: "POST",
      body: formData
    });

    const data = await res.json();

    document.getElementById(`fileLink${index}`).innerHTML = `
      <a href="http://localhost:5000${data.filePath}" target="_blank">
        📄 View Uploaded File
      </a>
    `;

    alert("File uploaded successfully");

  } catch (err) {
    console.log(err);
    alert("Upload failed");
  }
}

// 🔄 LOAD EXISTING FILES (VERY IMPORTANT)
async function loadFiles() {
  try {
    const res = await fetch(api);
    const data = await res.json();

    data.forEach(subject => {
      const index = subject.subjectCode.split("-")[1];

      if (document.getElementById(`fileLink${index}`)) {
        document.getElementById(`fileLink${index}`).innerHTML = `
          <a href="http://localhost:5000${subject.filePath}" target="_blank">
            📄 View Uploaded File
          </a>
        `;
      }
    });

  } catch (err) {
    console.log(err);
  }
}

// 🔄 CALL LOAD
loadFiles();
