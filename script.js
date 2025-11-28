// STEP 1: declation dyal les variables
var items = [];
var editingIndex = -1; 

// STEP 2: FUNCTIONS

// had function kanzido biha student
function addItem() {
    var nameInput = document.getElementById("nameInput");
    var valueInput = document.getElementById("valueInput");
    var name = nameInput.value.trim();
    var age = valueInput.value.trim();

    // had condition bash ychof wach l inputs 3amrin wla la
    if (name === "" || age === "") {
        alert("Please enter both name and age.");
        return;
    }

    // had condition bash ychof wach kayn editing wla la
    if (editingIndex !== -1) {
        items[editingIndex].name = name;
        items[editingIndex].Age = age;

        editingIndex = -1;
        document.querySelector(".btn").textContent = "Add Student";
        alert("Student updated successfully!");
    } 
    else {
        // Create obj
        var item = {
            name: name,
            Age: age
        };

        // hadi zyada dyal item ihiya student jdid l array dyalna
        items[items.length] = item;
        alert("Student added successfully!");
    }

    // kankhwiw biha l inputs
    nameInput.value = "";
    valueInput.value = "";

    // Refresh table bach yban lina students  jdad lidkhalna
    renderTable();
}

// function bach itla3 lina table dyal students
function renderTable() {
    var tbody = document.getElementById("studentTableBody");
    tbody.innerHTML = "";

    // If dyal items khawi
    if (items.length === 0) {
        tbody.innerHTML = "<tr><td colspan='4'>No students yet</td></tr>";
        return;
    }

    // Loop dyal items w nprintiw kol wa7ed f table
    for (var i = 0; i < items.length; i++) {
        var row = `
            <tr>
                <td>${items[i].name}</td>
                <td>${items[i].Age}</td>
                <td><button onclick="editItem(${i})">Edit</button></td>
                <td><button onclick="deleteItem(${i})">Delete</button></td>
            </tr>
        `;
        tbody.innerHTML += row;
    }
}

// EDIT ITEM
function editItem(index) {
    var item = items[index];

    // hadi kat3amer l inputs b data dyal student li bghina neditaw
    document.getElementById("nameInput").value = item.name;
    document.getElementById("valueInput").value = item.Age;

    editingIndex = index;

    // Change button text
    document.querySelector(".btn").textContent = "Update";
}

// DELETE ITEM
function deleteItem(index) {
    var confirmDelete = confirm("Are you sure you want to delete this student?");
    if (!confirmDelete) return;

    items.splice(index, 1);
    alert("Student deleted successfully!");

    // Refresh table
    renderTable();
}
