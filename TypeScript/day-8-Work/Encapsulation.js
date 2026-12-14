"use strict";
class AccountDetails {
    atmPin;
    cardNumber;
    cvv;
    constructor(atmPin, cardNumber, cvv) {
        this.atmPin = atmPin;
        this.cardNumber = cardNumber;
        this.cvv = cvv;
    }
    setAtmPin(atmPin) {
        this.atmPin = atmPin;
    }
    getCardDetails() {
        return {
            "atmPin": this.atmPin,
            "cardNumber": this.cardNumber,
            "cvv": this.cvv
        };
    }
}
let card1 = new AccountDetails(1234, 1234567890123456, 123);
console.log(card1.getCardDetails());
card1.setAtmPin(4321);
console.log(card1.getCardDetails());
