// Member 4: Update feature
function startEdit(id) {
    const student = students.find((s) => Number(s.id) === Number(id));
    if (!student) return;

    document.getElementById("student-id").value = student.id;
    document.getElementById("name").value = student.name;
    document.getElementById("course").value = student.course;
    document.getElementById("year").value = student.year_level;
    document.getElementById("save-btn").textContent = "Update Student";
    document.getElementById("cancel-btn").hidden = false;
    document.getElementById("name").focus();
}

async function updateStudent(id, data) {
    const res = await apiRequest("update.php", "PUT", { id, ...data });
    if (!res.success) {
        alert(res.message || "Failed to update student.");
        return;
    }
    resetForm();
    renderTable();
}

document.getElementById("cancel-btn").addEventListener("click", () => {
    resetForm();
});