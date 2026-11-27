
document.addEventListener("DOMContentLoaded", function () {

    // Check Admin Login
    if (sessionStorage.getItem("adminLoggedIn") !== "true") {
        window.location.replace("login.html");
        return;
    }

    const ordersTableBody = document.getElementById("ordersTableBody");
    const searchOrder = document.getElementById("searchOrder");
    const emptyMessage = document.getElementById("emptyOrdersMessage");
    const logoutBtn = document.getElementById("logoutBtn");

    // Demo Orders
    let orders = JSON.parse(localStorage.getItem("glamOrders"));

    if (!orders) {
        orders = [
            {
                id: "GG1001",
                customer: "Priya Sharma",
                product: "Rose Lipstick",
                amount: 499,
                date: "2026-10-25",
                status: "Pending"
            },
            {
                id: "GG1002",
                customer: "Sneha Patil",
                product: "Face Cream",
                amount: 799,
                date: "2026-10-26",
                status: "Processing"
            },
            {
                id: "GG1003",
                customer: "Anjali Desai",
                product: "Kajal",
                amount: 299,
                date: "2026-10-27",
                status: "Delivered"
            }
        ];

        saveOrders();
    }

    function saveOrders() {
        localStorage.setItem("glamOrders", JSON.stringify(orders));
    }

    // Logout
    logoutBtn.addEventListener("click", function () {
        sessionStorage.removeItem("adminLoggedIn");
        window.location.replace("login.html");
    });

    // Display Orders
    function displayOrders(list = orders) {

        ordersTableBody.innerHTML = "";

        if (list.length === 0) {
            emptyMessage.style.display = "block";
            return;
        }

        emptyMessage.style.display = "none";

        list.forEach(function (order) {

            const row = document.createElement("tr");

            function addCell(value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
                return cell;
            }

            addCell(order.id);
            addCell(order.customer);
            addCell(order.product);
            addCell("₹" + order.amount);
            addCell(order.date);

            // Status Dropdown
            const statusCell = document.createElement("td");
            const statusSelect = document.createElement("select");

            statusSelect.className = "order-status";

            ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"]
                .forEach(function (status) {

                    const option = document.createElement("option");
                    option.value = status;
                    option.textContent = status;

                    if (order.status === status) {
                        option.selected = true;
                    }

                    statusSelect.appendChild(option);
                });

            statusSelect.addEventListener("change", function () {
                order.status = statusSelect.value;
                saveOrders();
            });

            statusCell.appendChild(statusSelect);
            row.appendChild(statusCell);

            // Delete Button
            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", function () {

                if (confirm("Delete this order?")) {

                    orders = orders.filter(function (item) {
                        return item.id !== order.id;
                    });

                    saveOrders();
                    displayOrders();
                }
            });

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            ordersTableBody.appendChild(row);
        });
    }

    // Search Orders
    searchOrder.addEventListener("input", function () {

        const searchText = searchOrder.value.toLowerCase();

        const filteredOrders = orders.filter(function (order) {
            return (
                order.customer.toLowerCase().includes(searchText) ||
                order.id.toLowerCase().includes(searchText) ||
                order.product.toLowerCase().includes(searchText)
            );
        });

        displayOrders(filteredOrders);
    });

    displayOrders();

});
