
document.addEventListener("DOMContentLoaded", function () {

    // Admin Login Check
    if (sessionStorage.getItem("adminLoggedIn") !== "true") {
        window.location.replace("login.html");
        return;
    }

    const tableBody = document.getElementById("customersTableBody");
    const searchInput = document.getElementById("searchCustomer");
    const emptyMessage = document.getElementById("emptyCustomersMessage");
    const logoutBtn = document.getElementById("logoutBtn");

    // Demo Customers
    let customers = JSON.parse(localStorage.getItem("glamCustomers"));

    if (!customers) {

        customers = [
            {
                id: "CUS1001",
                name: "Priya Sharma",
                email: "priya@gmail.com",
                mobile: "9876543210",
                city: "Pune"
            },
            {
                id: "CUS1002",
                name: "Sneha Patil",
                email: "sneha@gmail.com",
                mobile: "9876501234",
                city: "Mumbai"
            },
            {
                id: "CUS1003",
                name: "Anjali Desai",
                email: "anjali@gmail.com",
                mobile: "9876512345",
                city: "Nashik"
            }
        ];

        saveCustomers();
    }

    // Save Customers
    function saveCustomers() {
        localStorage.setItem(
            "glamCustomers",
            JSON.stringify(customers)
        );
    }

    // Logout
    logoutBtn.addEventListener("click", function () {
        sessionStorage.removeItem("adminLoggedIn");
        window.location.replace("login.html");
    });

    // Display Customers
    function displayCustomers(list = customers) {

        tableBody.innerHTML = "";

        if (list.length === 0) {
            emptyMessage.style.display = "block";
            return;
        }

        emptyMessage.style.display = "none";

        list.forEach(function (customer) {

            const row = document.createElement("tr");

            function addCell(value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            }

            addCell(customer.id);
            addCell(customer.name);
            addCell(customer.email);
            addCell(customer.mobile);
            addCell(customer.city);

            // Delete Button
            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", function () {

                if (confirm("Are you sure you want to delete this customer?")) {

                    customers = customers.filter(function (item) {
                        return item.id !== customer.id;
                    });

                    saveCustomers();
                    displayCustomers();
                }
            });

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            tableBody.appendChild(row);
        });
    }

    // Search Customers
    searchInput.addEventListener("input", function () {

        const searchText = searchInput.value.toLowerCase();

        const filteredCustomers = customers.filter(function (customer) {

            return (
                customer.name.toLowerCase().includes(searchText) ||
                customer.email.toLowerCase().includes(searchText) ||
                customer.mobile.includes(searchText) ||
                customer.city.toLowerCase().includes(searchText)
            );
        });

        displayCustomers(filteredCustomers);
    });

    // Initial Display
    displayCustomers();

});
