interface Payment{
totalPrice?: number;
UPI(totalPrice:number):void;
netBanking(totalPrice:number):void;
cardPayment(totalPrice:number): void;
}

abstract class UPIPaymentProcess implements Payment{
    UPI(totalPrice: number): void {
        console.log(totalPrice," payment process using UPI.");
        
    }
    abstract netBanking(totalPrice:number):void;
    abstract cardPayment(totalPrice:number): void;
}

abstract class NetBankingPaymentProcess extends UPIPaymentProcess{

    netBanking(totalPrice: number): void {
        console.log(totalPrice," payment process using net banking.");
    }
    abstract cardPayment(totalPrice:number): void;
}

class CardPaymentProcess extends NetBankingPaymentProcess{
    cardPayment(totalPrice: number): void {
        console.log(totalPrice," payment process using card payment.");
    }
}

class 

let p1 = new CardPaymentProcess();
p1.UPI(5000);
p1.netBanking(4300);
p1.cardPayment(5200);
