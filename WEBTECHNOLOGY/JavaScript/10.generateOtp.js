// function generateOtp() {
//     let randomNum=Math.random()*10000
//     let otp=Math.floor(randomNum)
//     //console.log(otp);
    
//     if(otp>1000 && otp<10000){
//         console.log(otp);
//     }
//     else{
//         generateOtp()
//     }
// }
// generateOtp()

//? short cut
function generateOtp() {
   
    let otp=Math.floor(Math.random()*10000);
    (otp>1000 && otp<10000)?console.log(otp):  generateOtp();
   
}
generateOtp()