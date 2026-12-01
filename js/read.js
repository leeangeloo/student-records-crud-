// Member 3: Read feature (frontend)
let students = [];

const tableBody = document.querySelector("#student-table tbody");
const searchInput = document.getElementById("search");

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text ?? "");
  return div.innerHTML;
}

async function loadStudents() {
  try {
    const result = await apiRequest("read.php", "GET");
    if (result.success) {
      students = result.data;
    } else {
      students = [];
      alert(result.message || "Failed to load students.");
    }
  } catch (error) {
    console.error("Error loading students:", error);
    students = [];
    alert("Unable to load students. Please try again.");
  }
  drawRows();
}

function renderTable() {
  return loadStudents();
}

function drawRows() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(query) ||
      s.course.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="4">No students found.</td></tr>';
    return;
  }

  tableBody.innerHTML = filtered
    .map(
      (s) => `
      <tr>
        <td>${escapeHtml(s.name)}</td>
        <td>${escapeHtml(s.course)}</td>
        <td>${escapeHtml(s.year_level)}</td>
        <td>
          <button type="button" class="edit-btn" data-id="${s.id}">Edit</button>
          <button type="button" class="delete-btn" data-id="${s.id}">Delete</button>
        </td>
      </tr>`
    )
    .join("");
}

searchInput.addEventListener("input", drawRows);

tableBody.addEventListener("click", (e) => {
  const btn = e.target.closest(".edit-btn");
  if (btn && typeof startEdit === "function") startEdit(btn.dataset.id);
});

loadStudents();