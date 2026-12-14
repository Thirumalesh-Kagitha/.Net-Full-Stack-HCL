
import { User } from "./User";
import { Order } from "./Order";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export class Customer extends User {
    private orderHistory: Order[] = [];

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

    displayRole(): void {
        console.log("Role: Customer");
    }

    // Method overloading signatures
    placeOrder(productName: string): void;

    placeOrder(productName: string, quantity: number): void;

    placeOrder(
        productName: string,
        quantity: number,
        couponCode: string
    ): void;

    // Actual method implementation
    placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): void {

        // Demonstration unit price
        const unitPrice = 500;

        let total = ShoppingUtils.calculateTotal(
            unitPrice,
            quantity
        );

        if (couponCode) {
            const discount = ShoppingUtils.calculateDiscount(
                total,
                10
            );

            total = total - discount;

            console.log("Coupon Applied: " + couponCode);
            console.log("Discount: ₹" + discount);
        }

        const order = new Order(
            ShoppingUtils.generateOrderId(),
            productName,
            quantity,
            total
        );

        this.orderHistory.push(order);

        console.log("\nOrder placed successfully!");
        order.displayOrder();
    }

    viewOrderHistory(): void {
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
