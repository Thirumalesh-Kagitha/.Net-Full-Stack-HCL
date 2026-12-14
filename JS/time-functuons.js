let count =0;
let intervalId = setInterval(()=>{
console.log("OTP:");
let otp = Math.floor(100000 + Math.random() * 900000);
console.log(otp);
count++
if(count>=5){
    clearInterval(intervalId);
}
},1000)


