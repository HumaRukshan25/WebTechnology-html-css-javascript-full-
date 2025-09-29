function addUser() {
    const nameInput = document.getElementById("studentName");
    const name = nameInput.value.trim();

    if (name === "") {
        alert("Please enter a name.");
        return;
    }

    const container = document.getElementById("studentList");
    const div = document.createElement("div");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = " " + name + " ";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete the name";
    deleteBtn.onclick = function () {
        const confirmed = confirm("Are you sure you want to delete this name?");
        if (confirmed) {
            container.removeChild(div);
        }
    };

    div.appendChild(checkbox);
    div.appendChild(span);
    div.appendChild(deleteBtn);
    div.appendChild(document.createElement("br"));

    container.appendChild(div);
    nameInput.value = "";
}

function deleteSelected() {
    const container = document.getElementById("studentList");
    const checkboxes = container.querySelectorAll("input[type='checkbox']");
    let anyChecked = false;

    checkboxes.forEach(cb => {
        if (cb.checked) {
            anyChecked = true;
        }
    });

    if (!anyChecked) {
        alert("Please select at least one name to delete.");
        return;
    }

    const confirmed = confirm("Are you sure you want to delete all selected names?");
    if (!confirmed) return;

    checkboxes.forEach(cb => {
        if (cb.checked) {
            container.removeChild(cb.parentElement);
        }
    });
}
