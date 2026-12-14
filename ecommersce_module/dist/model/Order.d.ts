import { OrderType } from "../types/OrderType.js";
export declare class Order {
    private orderDetails;
    constructor(orderDetails: OrderType);
    getOrder(): OrderType;
}
export declare function callOrder(details: OrderType): OrderType;
//# sourceMappingURL=Order.d.ts.map