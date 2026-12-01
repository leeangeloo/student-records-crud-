// Member 3: Read feature (frontend)
// Other modules rely on: the global `students` array, renderTable(), loadStudents().

let students = [];

const tableBody = document.querySelector("#student-table tbody");
const searchInput = document.getElementById("search");

// Escape text so student data cannot inject HTML.
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text ?? "");
  return div.innerHTML;
}

// Fetch all students from the backend.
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

// Re-fetch and redraw (create.js and update.js call this).
function renderTable() {
  return loadStudents();
}

// Draw the rows, applying the search filter.
function drawRows() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(query) ||
      s.course.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    tableBody.innerHTML =
      '<tr><td colspan="4">No students found.</td></tr>';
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

// Search as the user types.
searchInput.addEventListener("input", drawRows);

// Edit button -> startEdit() from update.js.
tableBody.addEventListener("click", (e) => {
  const btn = e.target.closest(".edit-btn");
  if (btn && typeof startEdit === "function") startEdit(btn.dataset.id);
});

// Load the list when the page opens.
loadStudents();