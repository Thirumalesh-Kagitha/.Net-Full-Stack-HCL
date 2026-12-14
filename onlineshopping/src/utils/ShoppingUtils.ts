
export namespace ShoppingUtils {

    export function calculateDiscount(
        amount: number,
        percentage: number
    ): number {
        return (amount * percentage) / 100;
    }

    export function calculateTotal(
        price: number,
        quantity: number
    ): number {
        return price * quantity;
    }

    export function generateOrderId(): string {
        return "ORD" + Date.now();
    }
}
