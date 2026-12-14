import { callUsers } from "./model/Users.js";
import { Product } from "./model/Products.js";
import { callOrder, Order } from "./model/Order.js";
let user = callUsers({ name: "Thiru", phoneNo: 1234567890, age: 22, email: "thiru@example.com" });
console.log(user);
class orderDisplay extends Order {
    static callOrderProperties() {
        let o1 = callOrder({ orderId: "ORD123", orderState: "Shipped", userId: "USR456", deliveryAddress: "123 Main St", orderDate: new Date() });
        console.log(o1);
    }
}
class Display extends Product {
    static callProductProperties() {
        let p1 = new Product({ name: "Laptop", brand: "Samsung", price: 20000 });
        console.log(p1.getProduct());
        p1.productDetails.name = "Mobile";
        p1.productDetails.brand = "Apple";
        console.log("Updated Product Details:", p1.getProduct());
    }
}
Display.callProductProperties();
orderDisplay.callOrderProperties();
//# sourceMappingURL=main.js.map