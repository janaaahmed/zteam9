// Display success and error messages
function showMessage(element, message, type) {
    if (!element) return;

    element.textContent = message;
    element.className = type === "success"
        ? "success-message mt-3"
        : "error-message mt-3";
}


// REGISTER
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");

        if (!name || !email || !password || !confirmPassword) {
            showMessage(message, "Please fill in all fields.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showMessage(message, "Passwords do not match.", "error");
            return;
        }

        showMessage(message, "Account created for " + name + "!", "success");
        registerForm.reset();
    });
}


// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        if (!email || !password) {
            showMessage(message, "Please enter email and password.", "error");
            return;
        }

        showMessage(message, "Welcome back!", "success");
        loginForm.reset();
    });
}


// PROFILE
const profileForm = document.getElementById("profileForm");

if (profileForm) {
    const profileFields = [
        "profileName",
        "profileEmail",
        "profilePhone",
        "profileMajor"
    ];

    const savedProfile = JSON.parse(
        localStorage.getItem("studentProfile") || "null"
    );

    if (savedProfile) {
        profileFields.forEach(function(id) {
            document.getElementById(id).value = savedProfile[id];
        });

        updateProfileCard(savedProfile);
    }

    profileForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const data = {};

        profileFields.forEach(function(id) {
            data[id] = document.getElementById(id).value.trim();
        });

        const message = document.getElementById("profileMessage");

        if (Object.values(data).some(value => !value)) {
            showMessage(message, "Please fill in all fields.", "error");
            return;
        }

        localStorage.setItem("studentProfile", JSON.stringify(data));

        updateProfileCard(data);

        showMessage(message, "Profile updated successfully!", "success");
    });
}


function updateProfileCard(data) {
    document.getElementById("displayName").textContent = data.profileName;
    document.getElementById("displayEmail").textContent = data.profileEmail;
    document.getElementById("displayPhone").textContent = data.profilePhone;
    document.getElementById("displayMajor").textContent = data.profileMajor;
}


// STUDENTS CRUD
const studentsTableBody = document.getElementById("studentsTableBody");

if (studentsTableBody) {

    const STORAGE_KEY = "studentPortalStudents";

    let students = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || [
        {
            id: 1,
            name: "Ahmad Ali",
            email: "ahmad@example.com",
            major: "Computer Science"
        },
        {
            id: 2,
            name: "Sara Omar",
            email: "sara@example.com",
            major: "Information Technology"
        },
        {
            id: 3,
            name: "Khaled Sami",
            email: "khaled@example.com",
            major: "Software Engineering"
        }
    ];

    let nextId = students.reduce(function(max, student) {
        return Math.max(max, student.id);
    }, 0) + 1;

    const form = document.getElementById("studentForm");
    const container = document.getElementById("studentFormContainer");
    const addButton = document.getElementById("addStudentBtn");
    const cancelButton = document.getElementById("cancelStudentBtn");

    const idField = document.getElementById("studentId");
    const nameField = document.getElementById("studentName");
    const emailField = document.getElementById("studentEmail");
    const majorField = document.getElementById("studentMajor");

    const title = document.getElementById("formTitle");
    const message = document.getElementById("studentsMessage");


    function saveStudents() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    }


    function renderStudents() {
        studentsTableBody.innerHTML = "";

        students.forEach(function(student, index) {
            const row = document.createElement("tr");

            const values = [
                index + 1,
                student.name,
                student.email,
                student.major
            ];

            values.forEach(function(value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actions = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "btn btn-warning btn-sm me-2";
            editButton.textContent = "Edit";

            editButton.addEventListener("click", function() {
                editStudent(student.id);
            });

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "btn btn-danger btn-sm";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function() {
                deleteStudent(student.id);
            });

            actions.append(editButton, deleteButton);
            row.appendChild(actions);

            studentsTableBody.appendChild(row);
        });
    }


    // Add Student
    addButton.addEventListener("click", function() {
        form.reset();
        idField.value = "";
        title.textContent = "Add New Student";
        container.style.display = "block";
    });


    // Save Student
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = nameField.value.trim();
        const email = emailField.value.trim();
        const major = majorField.value;

        if (!name || !email || !major) {
            showMessage(message, "Please fill in all fields.", "error");
            return;
        }

        if (idField.value) {
            const student = students.find(function(item) {
                return item.id === Number(idField.value);
            });

            if (student) {
                student.name = name;
                student.email = email;
                student.major = major;
            }

            showMessage(message, "Student updated successfully!", "success");

        } else {
            students.push({
                id: nextId++,
                name: name,
                email: email,
                major: major
            });

            showMessage(message, "Student added successfully!", "success");
        }

        saveStudents();
        renderStudents();

        form.reset();
        idField.value = "";
        container.style.display = "none";
    });


    // Edit Student
    function editStudent(id) {
        const student = students.find(function(item) {
            return item.id === id;
        });

        if (!student) return;

        idField.value = student.id;
        nameField.value = student.name;
        emailField.value = student.email;
        majorField.value = student.major;

        title.textContent = "Edit Student";
        container.style.display = "block";
    }


    // Delete Student
    function deleteStudent(id) {
        const confirmed = confirm("Are you sure you want to delete this student?");

        if (!confirmed) return;

        students = students.filter(function(student) {
            return student.id !== id;
        });

        saveStudents();
        renderStudents();

        showMessage(message, "Student deleted successfully!", "success");
    }


    // Cancel
    cancelButton.addEventListener("click", function() {
        form.reset();
        idField.value = "";
        container.style.display = "none";
    });


    renderStudents();
}