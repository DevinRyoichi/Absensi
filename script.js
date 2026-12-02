document.addEventListener("DOMContentLoaded", () => {
    const skeletonWrapper = document.getElementById("skeleton-wrapper");
    const loginView = document.getElementById("login-view");
    const dashboardView = document.getElementById("dashboard-view");
    const detailView = document.getElementById("detail-view");

    const loginForm = document.getElementById("login-form");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("toggle-password");
    const errorMessage = document.getElementById("error-message");
    const userDisplay = document.getElementById("user-display");

    // Dummy classes data from Page 2 & 3
    const classesData = [
        {
            id: 1,
            name: "Web Development",
            code: "CS 201",
            professor: "Dr. Sarah Wilson",
            semester: "Fall semester 2026",
            credits: "Undergraduate · 3 credits",
            latestSession: "Wed, 2 Dec · 09:00–10:30",
            sessionTitle: "Responsive layouts & CSS",
            sessionNumber: "Session 15",
            sessionDate: "Wednesday, 2 December 2026",
            time: "09:00–10:30",
            location: "Room B-204  •  Main campus",
            attendedCount: "12 / 14 attended",
            status: "Not marked" // Not marked, Absent, Present
        },
        {
            id: 2,
            name: "Database Systems",
            code: "CS 204",
            professor: "Prof. James Lee",
            semester: "Fall semester 2026",
            credits: "Undergraduate · 3 credits",
            latestSession: "Wed, 2 Dec · 13:00–14:30",
            sessionTitle: "SQL Joins & Indexing",
            sessionNumber: "Session 14",
            sessionDate: "Wednesday, 2 December 2026",
            time: "13:00–14:30",
            location: "Room C-102  •  Main campus",
            attendedCount: "13 / 14 attended",
            status: "Not marked"
        },
        {
            id: 3,
            name: "UI/UX Design",
            code: "DS 102",
            professor: "Ms. Olivia Chen",
            semester: "Fall semester 2026",
            credits: "Undergraduate · 3 credits",
            latestSession: "Tue, 1 Dec · 10:00–11:30",
            sessionTitle: "Wireframing & Prototyping",
            sessionNumber: "Session 12",
            sessionDate: "Tuesday, 1 December 2026",
            time: "10:00–11:30",
            location: "Studio A  •  Design Dept",
            attendedCount: "12 / 14 attended",
            status: "Absent"
        },
        {
            id: 4,
            name: "Computer Networks",
            code: "CS 210",
            professor: "Dr. Daniel Park",
            semester: "Fall semester 2026",
            credits: "Undergraduate · 4 credits",
            latestSession: "Tue, 1 Dec · 13:00–14:30",
            sessionTitle: "TCP/IP Protocol Stack",
            sessionNumber: "Session 13",
            sessionDate: "Tuesday, 1 December 2026",
            time: "13:00–14:30",
            location: "Room D-401  •  Tech Building",
            attendedCount: "14 / 14 attended",
            status: "Present"
        },
        {
            id: 5,
            name: "Discrete Mathematics",
            code: "MA 201",
            professor: "Prof. Emma Davis",
            semester: "Fall semester 2026",
            credits: "Undergraduate · 3 credits",
            latestSession: "Mon, 30 Nov · 09:00–10:30",
            sessionTitle: "Graph Theory & Trees",
            sessionNumber: "Session 16",
            sessionDate: "Monday, 30 November 2026",
            time: "09:00–10:30",
            location: "Room A-105  •  Science Hall",
            attendedCount: "13 / 14 attended",
            status: "Present"
        },
        {
            id: 6,
            name: "Software Engineering",
            code: "CS 215",
            professor: "Dr. Michael Brown",
            semester: "Fall semester 2026",
            credits: "Undergraduate · 3 credits",
            latestSession: "Mon, 30 Nov · 13:00–14:30",
            sessionTitle: "Agile & Scrum Methodologies",
            sessionNumber: "Session 15",
            sessionDate: "Monday, 30 November 2026",
            time: "13:00–13:30",
            location: "Room B-302  •  Main campus",
            attendedCount: "13 / 14 attended",
            status: "Present"
        }
    ];

    let currentClassId = null;

    // Simulate skeleton loading on startup (1.5 seconds)
    setTimeout(() => {
        skeletonWrapper.classList.add("hidden");
        loginView.classList.remove("hidden");
    }, 1500);

    // Password Toggle
    togglePassword.addEventListener("click", () => {
        const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
        passwordInput.setAttribute("type", type);
        togglePassword.textContent = type === "password" ? "Show" : "Hide";
    });

    // Login Form Submit
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        errorMessage.classList.add("hidden");

        if (username === "Ryoichi" && password === "default123") {
            userDisplay.textContent = username;
            loginView.classList.add("hidden");
            dashboardView.classList.remove("hidden");
            renderClassesTable();
        } else {
            errorMessage.classList.remove("hidden");
        }
    });

    // Render Classes Table
    function renderClassesTable() {
        const tbody = document.getElementById("classes-tbody");
        tbody.innerHTML = "";

        classesData.forEach((cls) => {
            const tr = document.createElement("tr");

            // Status configuration
            let dotClass = "red";
            let statusText = cls.status;
            if (cls.status === "Present") dotClass = "green";
            else if (cls.status === "Absent") dotClass = "yellow";
            else if (cls.status === "Not marked") dotClass = "red";

            tr.innerHTML = `
                <td>
                    <div class="class-cell-title">${cls.name}</div>
                    <div class="class-cell-code">${cls.code} • ${cls.professor}</div>
                </td>
                <td>
                    <div class="session-date">${cls.latestSession}</div>
                    <div class="session-attend-count">${cls.attendedCount}</div>
                </td>
                <td>
                    <span class="status-badge-cell">
                        <span class="dot ${dotClass}"></span>
                        ${statusText}
                    </span>
                </td>
                <td style="text-align: right;">
                    <button class="view-btn" data-id="${cls.id}">View class →</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        // Attach event listeners to view buttons
        document.querySelectorAll(".view-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const id = parseInt(e.target.getAttribute("data-id"));
                openClassDetail(id);
            });
        });
    }

    // Open Class Detail Page
    function openClassDetail(id) {
        currentClassId = id;
        const cls = classesData.find(c => c.id === id);
        if (!cls) return;

        document.getElementById("detail-breadcrumb-title").textContent = cls.name;
        document.getElementById("detail-title").textContent = cls.name;
        document.getElementById("detail-meta").textContent = `${cls.code}  •  ${cls.professor}  •  ${cls.semester}`;
        document.getElementById("detail-badge").textContent = cls.credits;

        document.getElementById("session-title").textContent = cls.sessionTitle;
        document.getElementById("session-subtitle").textContent = `${cls.sessionNumber}  •  ${cls.sessionDate}`;
        document.getElementById("session-time").textContent = cls.time;
        document.getElementById("session-location").textContent = cls.location;

        updateStatusPillAndButtons(cls.status);

        dashboardView.classList.add("hidden");
        detailView.classList.remove("hidden");
    }

    function updateStatusPillAndButtons(status) {
        const pill = document.getElementById("session-status-pill");
        pill.className = "status-pill";

        if (status === "Present") {
            pill.classList.add("green");
            pill.textContent = "● Present";
        } else if (status === "Absent") {
            pill.classList.add("yellow");
            pill.textContent = "● Absent";
        } else {
            pill.classList.add("red");
            pill.textContent = "● Not marked";
        }

        // Update active class on buttons
        document.querySelectorAll(".att-btn").forEach(btn => {
            const btnStatus = btn.getAttribute("data-status");
            if (btnStatus === status) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });
    }

    // Attendance button clicks
    document.querySelectorAll(".att-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const newStatus = e.target.getAttribute("data-status");
            const cls = classesData.find(c => c.id === currentClassId);
            if (cls) {
                cls.status = newStatus;
                updateStatusPillAndButtons(newStatus);
            }
        });
    });

    // Navigation Back Handlers
    const goBackToDashboard = (e) => {
        e.preventDefault();
        detailView.classList.add("hidden");
        dashboardView.classList.remove("hidden");
        renderClassesTable();
    };

    document.getElementById("back-btn").addEventListener("click", goBackToDashboard);
    document.getElementById("back-breadcrumb").addEventListener("click", goBackToDashboard);
    document.getElementById("back-to-classes-sidebar").addEventListener("click", goBackToDashboard);

    // Logout Handlers
    const logoutHandler = (e) => {
        e.preventDefault();
        dashboardView.classList.add("hidden");
        detailView.classList.add("hidden");
        loginView.classList.remove("hidden");
        loginForm.reset();
    };

    document.getElementById("logout-btn").addEventListener("click", logoutHandler);
    document.getElementById("logout-btn-2").addEventListener("click", logoutHandler);
});
