export class Order {
    constructor(orderDetails) {
        this.orderDetails = orderDetails;
    }
    getOrder() {
        return this.orderDetails;
    }
}
export function callOrder(details) {
    let o1 = new Order(details);
    return o1.getOrder();
}
//# sourceMappingURL=Order.js.map