export interface OrderType{
    orderId : string;
    orderState : string;
    userId : string;
    deliveryAddress : string;
    readonly orderDate : Date;
}