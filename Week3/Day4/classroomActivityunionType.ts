
type PaymentMethod = "UPI"|"CreditCard"|"DebitCard"

function makePayment(paymethod:PaymentMethod){

    if(paymethod === "UPI"){
        console.log("PaymentMethod is UPI")
    }
    else if(paymethod === "CreditCard"){
        console.log("PaymentMethod is CreditCard")
    }
    else if(paymethod === "DebitCard"){
        console.log("PaymentMethod is DebitCard")
    }
    else {
        console.log("Payment is not valid")
    }
}
makePayment("UPI")
makePayment("DebitCard")

    


