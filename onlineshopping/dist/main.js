"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Admin_1 = require("./models/Admin");
const Customer_1 = require("./models/Customer");
const Product_1 = require("./models/Product");
const Order_1 = require("./models/Order");
const Storage_1 = require("./generics/Storage");
const ShoppingUtils_1 = require("./utils/ShoppingUtils");
// Create Admin object
const admin = new Admin_1.Admin(1, "Asha", "asha@gmail.com");
console.log("========== ADMIN DETAILS ==========");
admin.login();
admin.displayRole();
admin.displayAccountStatus();
// Create Product objects
console.log("\n========== PRODUCT MANAGEMENT ==========");
const product1 = new Product_1.Product(101, "Smartphone", 15000);
const product2 = new Product_1.Product(102, "Headphones", 2000);
// Add products
admin.addProduct(product1);
admin.addProduct(product2);
// View products
admin.viewProducts();
// Update product
admin.updateProduct(102, "Wireless Headphones", 2500);
// Test negative price
admin.updateProduct(102, "Wireless Headphones", -500);
// View updated products
admin.viewProducts();
// Create Customer object
console.log("\n========== CUSTOMER DETAILS ==========");
const customer = new Customer_1.Customer(2, "Rahul", "rahul@gmail.com");
customer.login();
customer.displayRole();
// Place orders using method overloading
console.log("\n========== ORDER MANAGEMENT ==========");
customer.placeOrder("Smartphone");
customer.placeOrder("Headphones", 2);
customer.placeOrder("Keyboard", 3, "SAVE10");
// View customer order history
customer.viewOrderHistory();
// Generic storage for Products
console.log("\n========== GENERIC STORAGE ==========");
const productStorage = new Storage_1.Storage();
productStorage.addItem(product1);
productStorage.addItem(product2);
console.log("Stored Products:");
productStorage.getAllItems().forEach(product => {
    product.displayProduct();
});
// Generic storage for Customers
const customerStorage = new Storage_1.Storage();
customerStorage.addItem(customer);
console.log("Stored Customers:");
customerStorage.getAllItems().forEach(c => {
    console.log(c.name);
});
// Generic storage for Orders
const orderStorage = new Storage_1.Storage();
orderStorage.addItem(new Order_1.Order("ORD1001", "Mouse", 2, 1000));
console.log("Stored Orders:");
orderStorage.getAllItems().forEach(order => {
    order.displayOrder();
});
// Namespace functions
console.log("\n========== SHOPPING UTILITIES ==========");
console.log("Total Amount: ₹" +
    ShoppingUtils_1.ShoppingUtils.calculateTotal(1000, 2));
console.log("Discount: ₹" +
    ShoppingUtils_1.ShoppingUtils.calculateDiscount(2000, 10));
console.log("Generated Order ID: " +
    ShoppingUtils_1.ShoppingUtils.generateOrderId());
// Delete product
console.log("\n========== DELETE PRODUCT ==========");
admin.deleteProduct(101);
admin.viewProducts();
console.log("\n========== APPLICATION COMPLETED ==========");
