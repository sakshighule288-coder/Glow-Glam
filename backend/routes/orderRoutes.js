
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const Product = require("../models/Product");

// PLACE NEW ORDER
router.post("/", async (req, res) => {
    try {
        const { customerName, mobile, address, items } = req.body;

        if (!customerName || !mobile || !address || !items || items.length === 0) {
            return res.status(400).json({
                message: "Please fill all details!"
            });
        }

        let orderItems = [];
        let totalAmount = 0;

        for (const item of items) {
            const product = await Product.findById(item.productId);

            if (!product) {
                return res.status(404).json({
                    message: "Product not found!"
                });
            }

            const quantity = Number(item.quantity);

            if (!Number.isInteger(quantity) || quantity < 1) {
                return res.status(400).json({
                    message: "Invalid product quantity!"
                });
            }

            orderItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                quantity: quantity,
                image: product.image
            });

            totalAmount += product.price * quantity;
        }

        const newOrder = new Order({
            customerName,
            mobile,
            address,
            items: orderItems,
            totalAmount,
            paymentMethod: "Cash on Delivery",
            paymentStatus: "Pending",
            orderStatus: "Placed"
        });

        await newOrder.save();

        res.status(201).json({
            message: "Order placed successfully!",
            order: newOrder
        });

    } catch (error) {
        res.status(500).json({
            message: "Order failed!",
            error: error.message
        });
    }
});

module.exports = router;
