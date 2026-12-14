"use strict";
class UPIPaymentProcess {
    UPI(totalPrice) {
        console.log(totalPrice, " payment process using UPI.");
    }
}
class NetBankingPaymentProcess extends UPIPaymentProcess {
    netBanking(totalPrice) {
        console.log(totalPrice, " payment process using net banking.");
    }
}
class CardPaymentProcess extends NetBankingPaymentProcess {
    cardPayment(totalPrice) {
        console.log(totalPrice, " payment process using card payment.");
    }
}
let p1 = new CardPaymentProcess();
p1.UPI(5000);
p1.netBanking(4300);
p1.cardPayment(5200);
