
document.addEventListener("DOMContentLoaded", function () {

    // Admin Login Check
    if (sessionStorage.getItem("adminLoggedIn") !== "true") {
        window.location.replace("login.html");
        return;
    }

    const tableBody = document.getElementById("appointmentsTableBody");
    const searchInput = document.getElementById("searchAppointment");
    const emptyMessage = document.getElementById("emptyAppointmentsMessage");
    const logoutBtn = document.getElementById("logoutBtn");

    // Demo Appointments
    let appointments = JSON.parse(
        localStorage.getItem("glamAppointments")
    );

    if (!appointments) {

        appointments = [
            {
                id: "AP1001",
                customer: "Priya Sharma",
                mobile: "9876543210",
                service: "Bridal Makeup",
                date: "2026-11-05",
                time: "11:00 AM",
                status: "Pending"
            },
            {
                id: "AP1002",
                customer: "Sneha Patil",
                mobile: "9876501234",
                service: "Facial",
                date: "2026-11-06",
                time: "02:00 PM",
                status: "Confirmed"
            },
            {
                id: "AP1003",
                customer: "Anjali Desai",
                mobile: "9876512345",
                service: "Hair Styling",
                date: "2026-11-07",
                time: "04:00 PM",
                status: "Completed"
            }
        ];

        saveAppointments();
    }

    // Save Appointments
    function saveAppointments() {
        localStorage.setItem(
            "glamAppointments",
            JSON.stringify(appointments)
        );
    }

    // Logout
    logoutBtn.addEventListener("click", function () {
        sessionStorage.removeItem("adminLoggedIn");
        window.location.replace("login.html");
    });

    // Display Appointments
    function displayAppointments(list = appointments) {

        tableBody.innerHTML = "";

        if (list.length === 0) {
            emptyMessage.style.display = "block";
            return;
        }

        emptyMessage.style.display = "none";

        list.forEach(function (appointment) {

            const row = document.createElement("tr");

            function addCell(value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
                return cell;
            }

            addCell(appointment.id);
            addCell(appointment.customer);
            addCell(appointment.mobile);
            addCell(appointment.service);
            addCell(appointment.date);
            addCell(appointment.time);

            // Status Dropdown
            const statusCell = document.createElement("td");
            const statusSelect = document.createElement("select");

            statusSelect.className = "order-status";

            const statuses = [
                "Pending",
                "Confirmed",
                "Completed",
                "Cancelled"
            ];

            statuses.forEach(function (status) {

                const option = document.createElement("option");

                option.value = status;
                option.textContent = status;

                if (appointment.status === status) {
                    option.selected = true;
                }

                statusSelect.appendChild(option);
            });

            statusSelect.addEventListener("change", function () {
                appointment.status = statusSelect.value;
                saveAppointments();
            });

            statusCell.appendChild(statusSelect);
            row.appendChild(statusCell);

            // Delete Button
            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", function () {

                if (confirm("Delete this appointment?")) {

                    appointments = appointments.filter(function (item) {
                        return item.id !== appointment.id;
                    });

                    saveAppointments();
                    displayAppointments();
                }
            });

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            tableBody.appendChild(row);
        });
    }

    // Search Appointments
    searchInput.addEventListener("input", function () {

        const searchText = searchInput.value.toLowerCase();

        const filteredAppointments = appointments.filter(function (item) {

            return (
                item.customer.toLowerCase().includes(searchText) ||
                item.mobile.includes(searchText) ||
                item.service.toLowerCase().includes(searchText) ||
                item.id.toLowerCase().includes(searchText)
            );

        });

        displayAppointments(filteredAppointments);
    });

    // Initial Display
    displayAppointments();

});
