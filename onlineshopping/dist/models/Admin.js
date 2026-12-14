"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
        this.products = [];
    }
    displayRole() {
        console.log("Role: Admin");
    }
    addProduct(product) {
        const exists = this.products.some(p => p.getProductId() === product.getProductId());
        if (exists) {
            console.log("Product ID already exists.");
            return;
        }
        this.products.push(product);
        console.log("Product added successfully.");
    }
    updateProduct(productId, newName, newPrice) {
        const product = this.products.find(p => p.getProductId() === productId);
        if (product) {
            try {
                product.setProductName(newName);
                product.setPrice(newPrice);
                console.log("Product updated successfully.");
            }
            catch (error) {
                console.log("Update failed: " + error.message);
            }
        }
        else {
            console.log("Product not found.");
        }
    }
    deleteProduct(productId) {
        const index = this.products.findIndex(p => p.getProductId() === productId);
        if (index !== -1) {
            this.products.splice(index, 1);
            console.log("Product deleted successfully.");
        }
        else {
            console.log("Product not found.");
        }
    }
    viewProducts() {
        console.log("\nAvailable Products:");
        if (this.products.length === 0) {
            console.log("No products available.");
            return;
        }
        this.products.forEach(product => {
            product.displayProduct();
            console.log("----------------");
        });
    }
}
exports.Admin = Admin;
