
// Member 2: Create feature

// Get the student form.
const studentForm = document.getElementById("student-form");

// Add a new student.
async function addStudent(student) {
    const saveButton = document.getElementById("save-btn");

    try {
        saveButton.disabled = true;
        saveButton.textContent = "Saving...";

        const result = await apiRequest("create.php", "POST", student);

        if (result.success) {
            alert(result.message);

            if (typeof renderTable === "function") {
                renderTable();
            }

            resetForm();
        } else {
            alert(result.message);
        }
    } catch (error) {
        console.error("Error adding student:", error);
        alert("Unable to add student. Please try again.");
    } finally {
        saveButton.disabled = false;
        saveButton.textContent = "Add Student";
    }
}

// Reset the form fields.
function resetForm() {
    studentForm.reset();
    document.getElementById("student-id").value = "";
    document.getElementById("save-btn").textContent = "Add Student";
    document.getElementById("cancel-btn").hidden = true;
}

// Handle form submission.
studentForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const studentId = document.getElementById("student-id").value;
    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const yearLevel = Number(document.getElementById("year").value);

    // Validate student information.
    if (name === "" || course === "") {
        alert("Name and course are required.");
        return;
    }

    if (!Number.isInteger(yearLevel) || yearLevel < 1 || yearLevel > 5) {
        alert("Year level must be an integer between 1 and 5.");
        return;
    }

    const student = {
        name: name,
        course: course,
        year_level: yearLevel
    };

    // Check whether the form is adding or updating a student.
    if (studentId) {
        if (typeof updateStudent !== "function") {
            alert("Update feature is not available yet.");
            return;
        }

        await updateStudent(studentId, student);
    } else {
        await addStudent(student);
    }
});
