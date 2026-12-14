class AccountDetails{
    private atmPin: number;
    private cardNumber: number;
    private  cvv: number;
    constructor(atmPin: number, cardNumber: number, cvv: number){
        this.atmPin = atmPin;
        this.cardNumber = cardNumber;
        this.cvv = cvv;
    }

    public setAtmPin(atmPin: number){
        this.atmPin = atmPin;
    }



    public getCardDetails(){
        return {
            "atmPin": this.atmPin,
            "cardNumber": this.cardNumber,
            "cvv": this.cvv
        }

    }
}
let card1 = new AccountDetails(1234, 1234567890123456, 123);
console.log(card1.getCardDetails());

card1.setAtmPin(4321);
console.log(card1.getCardDetails());