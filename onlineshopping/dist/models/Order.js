"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = void 0;
class Order {
    constructor(orderId, productName, quantity, totalAmount) {
        this.orderId = orderId;
        this.productName = productName;
        this.quantity = quantity;
        this.totalAmount = totalAmount;
    }
    displayOrder() {
        console.log("Order ID: " + this.orderId);
        console.log("Product: " + this.productName);
        console.log("Quantity: " + this.quantity);
        console.log("Total Amount: ₹" + this.totalAmount);
    }
}
exports.Order = Order;
