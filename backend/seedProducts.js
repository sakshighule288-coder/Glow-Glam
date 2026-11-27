const mongoose = require("mongoose");
const Product = require("./models/Product");


const products = [
    {
        name: "Rose Glow Serum",
        category: "Skincare",
        price: 699,
        oldPrice: 899,
        badge: "BEST SELLER",
        image: "rose glow.webp",
        description: "Rose Glow Serum for glowing skin"
    },
    {
        name: "Hydrating Face Cream",
        category: "Skincare",
        price: 549,
        oldPrice: 699,
        badge: "POPULAR",
        image: "hydrating face.webp",
        description: "Hydrating Face Cream"
    },
    {
        name: "Luxury Lipstick",
        category: "Makeup",
        price: 399,
        oldPrice: 499,
        badge: "NEW",
        image: "red-lipstick-.jpg",
        description: "Luxury Lipstick"
    },
    {
        name: "Makeup Foundation",
        category: "Makeup",
        price: 799,
        oldPrice: 999,
        badge: "SALE",
        image: "foundation_makeup.webp",
        description: "Makeup Foundation"
    },
    {
        name: "Vitamin C Face Serum",
        category: "Skincare",
        price: 899,
        oldPrice: 1099,
        badge: "TRENDING",
        image: "pilgrim_seream.jpg",
        description: "Vitamin C Face Serum"
    },
    {
        name: "Luxury Perfume",
        category: "Fragrance",
        price: 1299,
        oldPrice: 1599,
        badge: "PREMIUM",
        image: "luxary perfume.jpg",
        description: "Luxury Perfume"
    },
    {
        name: "Matte Lip Gloss",
        category: "Makeup",
        price: 349,
        oldPrice: 449,
        badge: "NEW",
        image: "matte lip glos.jpg", 
        description: "Matte Lip Gloss"
    },
    {
        name: "Face Moisturizer",
        category: "Skincare",
        price: 599,
        oldPrice: 749,
        badge: "POPULAR",
        image: "face moisturizer.webp",
        description: "Face Moisturizer"
    },
    {
        name: "Makeup Brush Set",
        category: "Makeup",
        price: 499,
        oldPrice: 699,
        badge: "SALE",
        image: "mekup_brush.jpg",
        description: "Makeup Brush Set"
    },
    {
        name: "Hair Care Shampoo",
        category: "Haircare",
        price: 399,
        oldPrice: 499,
        badge: "NEW",
        image: "hair_shampoo.webp",
        description: "Hair Care Shampoo"
    },
    {
        name: "Hair Nourishing Oil",
        category: "Haircare",
        price: 449,
        oldPrice: 549,
        badge: "POPULAR",
        image: "hair_oil.webp",
        description: "Hair Nourishing Oil"
    },
    {
        name: "Compact Face Powder",
        category: "Makeup",
        price: 299,
        oldPrice: 399,
        badge: "BEST SELLER",
        image: "compact_powder.webp",
        description: "Compact Face Powder"
    },
    {
        name: "Sunscreen SPF",
        category: "Skincare",
        price: 499,
        oldPrice: 599,
        badge: "ESSENTIAL",
        image: "sunscreen.webp",
        description: "Sunscreen SPF"
    },
    {
        name: "Body Mist",
        category: "Fragrance",
        price: 599,
        oldPrice: 799,
        badge: "NEW",
        image: "body mist.jpg",
        description: "Body Mist"
    },
    {
        name: "Nail Polish Collection",
        category: "Makeup",
        price: 249,
        oldPrice: 349,
        badge: "SALE",
        image:"nailpaint.webp",
        description: "Nail Polish Collection"
    },
    {
        name: "Night Repair Cream",
        category: "Skincare",
        price: 999,
        oldPrice: 1299,
        badge: "PREMIUM",
        image: "nightcreem.webp",
        description: "Night Repair Cream"
    }
];

async function seedProducts() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/glow_glam");

        // आधीचे products काढून 16 नवीन products add होतील
        await Product.deleteMany({});
        await Product.insertMany(products);

        console.log("Successfully added all 16 products!");
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seedProducts();