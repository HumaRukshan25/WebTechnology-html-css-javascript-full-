//!24/06/2024
// //! control statement

// let a=10
// let b='10'
// if(a==b){
//     console.log('equal');
// }
// else{
//     console.log('not equal');
// }

// //? example
// if(true){
//     console.log('HELLO');
// }
// else{
//     console.log('bye');
// }

// //? example
// let rcb='loss';
// if(rcb==='won'){
//     console.log("E sala cup namde");
// }
// else{
//     console.log("Next sala cup namde");
// } 

// //? example
// let mockRating='p1c1';
// if(mockRating==='p1c1'){
//     console.log("getting requirements");
// }
// else{
//     console.log("moye moye");
// }

// //todo : example program : to check even or odd

// let num=100
// if(num%2==0){
//     console.log( num + " it is even number");
// }
// else{
//     console.log(num + " it is odd number");
// }

// //! 25/06/2024

// let num=0
// if(num>0){
//     console.log(num+"is +ve number");
// }
// else if(num<0){
//     console.log(num+"is -ve number");
// }
// else{
//     console.log(num+" is neither -ve nor +ve number");
// }

// //!
// let gender="female";
// if(gender==='male'){
//     console.log("Boy 👨🏻");
// }
// else if(gender==='female'){
//     console.log("Girl 👩🏻");
// }
// else{
//     console.log("Others 🤷🏻‍♀️");
// }

// //!
// let num1='hai'
// if(typeof(num1)==='number'){
// if(num1>0){
//     console.log(num1+ " is a +ve number");
// }
// else if(num1<0){
//     console.log(num1+ " is a -ve number");
// }
// else{
//     console.log(num1+ " is neither -ve nor +ve");
// }
// }
// else{
//     console.log(num1 + " is not a number");
// }

// //!
// let num1=-7
// if(num1>0){
//     if(num1%2==0){
//         console.log(num1+ " is an even number");
//     }
//     else{
//         console.log(num1+ " is an odd number"); 
//     }
// }
// else if(num1<0){
//     if(num1%2==0){
//         console.log(num1+ " is an even number");
//     }
//     else{
//         console.log(num1+ " is an odd number");
//     }

// }
// else{
//     console.log(num1+ " is neither even nor odd")
// }

// //!
// let n1=-7
// if(typeof(n1)==='number'){
//     if(n1>0){
//         console.log(n1+ " is +ve");

//     }
//     else if(n1<0){
//         console.log(n1 + " is -ve ");

//     }
//     else{
//         console.log(n1+ " is neither +ve nor -ve");
//     }
// }
// else{
//     console.log(n1+" not a number");
// }

// //!Switch case
// let n1 = 5;
// switch (n1) {
//   case 1:
//     console.log("monday");
//     break;
//   case 2:
//     console.log("tuesday");
//     break;
//   case 3:
//     console.log("wednesday");
//     break;
//   case 4:
//     console.log("thursday");
//     break;
//   case 5:
//     console.log("friday");
//     break;
//   case 6:
//     console.log("saturday");
//     break;
//   case 7:
//     console.log("sunday");
//     break;
//   default:
//     console.log("invalid");
    
// }

// //!
// let signal = "green";
// switch (signal) {
//   case "yellow":
//     console.log("go slow");
//     break;
//   case "red":
//     console.log("stop");
//     break;
//   case "green":
//     console.log("go");
//     break;

//   default:
//     console.log("invalid");
//     break;
// }

// //! important  questions asked in  interview
 //console.log( typeof typeof 10);//String
// console.log('3' + '3'-'3');//30
// console.log(!!false==!!"false");//false

// //! 26/06/2024 looping statements
// //! for loop

// for(let i=0; i<5;i++){
//     console.log("hello");//hello hello hello hello hello
// }

// //todo: program to print numbers from 10 to 20 using for loop
// for(let i=10;i<=20;i++){
//     console.log(i);
// }


// //todo : program to print odd numbers from 50 to 25
// for(let i=50;i>=25;i--){
//     if(i%2!=0){
//         console.log(i);
//     }
// }

// //todo: important interview qusestion
// let i=0;
// for(console.log("hello"); i<=5; console.log("world")){
//     console.log("Bye");
//     i+=2;
// }

//! while loop
let i=0;
while(i<=10){
    if(i%2==0)
    console.log(i);
    i++;
    }




