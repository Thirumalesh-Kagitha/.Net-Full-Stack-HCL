"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
const Order_1 = require("./Order");
const ShoppingUtils_1 = require("../utils/ShoppingUtils");
class Customer extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
        this.orderHistory = [];
    }
    displayRole() {
        console.log("Role: Customer");
    }
    // Actual method implementation
    placeOrder(productName, quantity = 1, couponCode) {
        // Demonstration unit price
        const unitPrice = 500;
        let total = ShoppingUtils_1.ShoppingUtils.calculateTotal(unitPrice, quantity);
        if (couponCode) {
            const discount = ShoppingUtils_1.ShoppingUtils.calculateDiscount(total, 10);
            total = total - discount;
            console.log("Coupon Applied: " + couponCode);
            console.log("Discount: ₹" + discount);
        }
        const order = new Order_1.Order(ShoppingUtils_1.ShoppingUtils.generateOrderId(), productName, quantity, total);
        this.orderHistory.push(order);
        console.log("\nOrder placed successfully!");
        order.displayOrder();
    }
    viewOrderHistory() {
        console.log("\nCustomer Order History:");
        if (this.orderHistory.length === 0) {
            console.log("No orders found.");
            return;
        }
        this.orderHistory.forEach(order => {
            order.displayOrder();
            console.log("----------------");
        });
    }
}
exports.Customer = Customer;
