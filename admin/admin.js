document.addEventListener("DOMContentLoaded", () => {

    // Admin Login Check
    if (sessionStorage.getItem("adminLoggedIn") !== "true") {
        window.location.href = "login.html";
        return;
    }

    const API_URL = "http://localhost:5000/api/products";

    const productForm = document.getElementById("productForm");
    const productName = document.getElementById("productName");
    const productCategory = document.getElementById("productCategory");
    const productPrice = document.getElementById("productPrice");
    const productImage = document.getElementById("productImage");

const productOldPrice = document.getElementById("productOldPrice");
const productBadge = document.getElementById("productBadge");



    const productDescription = document.getElementById("productDescription");
    const editId = document.getElementById("editId");

    const productTableBody = document.getElementById("productTableBody");
    const emptyMessage = document.getElementById("emptyMessage");
    const searchProduct = document.getElementById("searchProduct");
    const logoutBtn = document.getElementById("logoutBtn");

    let products = [];

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            sessionStorage.removeItem("adminLoggedIn");
            window.location.href = "login.html";
        });
    }

    // Get Products from MongoDB
    async function loadProducts() {
        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Products not load .");
            }

            products = await response.json();
            displayProducts(products);

        } catch (error) {
            console.error(error);
            alert(" Check the  Backend Server is on .");
        }
    }

    // Display Products
    function displayProducts(data) {
        productTableBody.innerHTML = "";

        if (data.length === 0) {
            emptyMessage.style.display = "block";
            return;
        }

        emptyMessage.style.display = "none";

        data.forEach((product) => {
            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            nameCell.textContent = product.name;

            const categoryCell = document.createElement("td");
            categoryCell.textContent = product.category;

            const priceCell = document.createElement("td");
            priceCell.textContent = "₹" + product.price;

            const imageCell = document.createElement("td");
            const image = document.createElement("img");

           // image.src = product.image;
           image.src = `http://localhost:5000/images/${product.image}`;
            image.alt = product.name;
            image.style.width = "55px";
            image.style.height = "55px";
            image.style.objectFit = "cover";

            imageCell.appendChild(image);

            image.onerror = () => {
                image.alt = "Image not available";
            };

            const descriptionCell = document.createElement("td");
            descriptionCell.textContent = product.description;

            const actionCell = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.type = "button";

            editButton.addEventListener("click", () => {
                editProduct(product);
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", () => {
                deleteProduct(product._id);
            });

            actionCell.append(editButton, deleteButton);

            row.append(
                nameCell,
                categoryCell,
                priceCell,
                imageCell,
                descriptionCell,
                actionCell
            );

            productTableBody.appendChild(row);
        });
    }

    // Add or Update Product
    productForm.addEventListener("submit", async (event) => {
        event.preventDefault();
const productData = {
    name: productName.value.trim(),
    category: productCategory.value,
    price: Number(productPrice.value),
    oldPrice: Number(productOldPrice.value),
    badge: productBadge.value,
    image: productImage.value.trim(),
    description: productDescription.value.trim()
};

        try {
            let response;

            if (editId.value) {
                response = await fetch(`${API_URL}/${editId.value}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(productData)
                });
            } else {
                response = await fetch(API_URL, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(productData)
                });
            }

            if (!response.ok) {
                const result = await response.json();
                throw new Error(result.message || "Product not  Save .");
            }

            alert("Product Successfully Saved!");

            productForm.reset();
            editId.value = "";

            await loadProducts();

        } catch (error) {
            alert(error.message);
        }
    });

    // Edit Product
    function editProduct(product) {
        productName.value = product.name;
        productCategory.value = product.category;
        productPrice.value = product.price;
        productImage.value = product.image;
        productDescription.value = product.description;
        productOldPrice.value = product.oldPrice;
        productBadge.value = product.badge;

        editId.value = product._id;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // Delete Product
    async function deleteProduct(id) {
        if (!confirm("This  Product Delete or not  ")) {
            return;
        }

        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                throw new Error("Product is not Delete.");
            }

            alert("Product Deleted Successfully!");

            await loadProducts();

        } catch (error) {
            alert(error.message);
        }
    }

    // Search Products
    searchProduct.addEventListener("input", () => {
        const searchValue = searchProduct.value.toLowerCase();

        const filteredProducts = products.filter((product) =>
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue)
        );

        displayProducts(filteredProducts);
    });

    // Load Products
    loadProducts();

});