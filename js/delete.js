// Member 5: Delete feature (frontend)
// Works with any button like: <button class="delete-btn" data-id="3">Delete</button>
async function deleteStudent(id) {
  if (!confirm("Delete this student record?")) return;

  try {
    const result = await apiRequest("delete.php", "DELETE", { id: Number(id) });

    if (result.success) {
      // Refresh the table. read.js should define loadStudents().
      if (typeof loadStudents === "function") {
        loadStudents();
      } else {
        document.querySelector(`[data-id="${id}"]`)?.closest("tr")?.remove();
      }
    } else {
      alert(result.message || "Could not delete the student.");
    }
  } catch (err) {
    alert("Network or server error while deleting.");
  }
}

// Event delegation: works even for rows added after the page loads.
document.querySelector("#student-table tbody").addEventListener("click", (e) => {
  const btn = e.target.closest(".delete-btn");
  if (btn) deleteStudent(btn.dataset.id);
});