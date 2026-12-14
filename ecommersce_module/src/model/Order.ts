import { OrderType } from "../types/OrderType.js";

export class Order{
    private orderDetails: OrderType;

    constructor(orderDetails: OrderType){
        this.orderDetails = orderDetails;
    }
    public getOrder(): OrderType{
        return this.orderDetails;
    }
}
export function callOrder(details: OrderType){
    let o1=new Order(details);
    return o1.getOrder();
}
