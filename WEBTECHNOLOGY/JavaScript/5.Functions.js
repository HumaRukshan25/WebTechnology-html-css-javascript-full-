// //!Functions
// //todo: General functions
// //!? functions without parameter and without return value
// function demo(){
//     console.log("hello");
// }
//demo()//hello

// //todo: example 2: addition program
// function add(){
//     let a=10
//     let b=20
//     let sum=a+b
//     console.log(sum);
// }
// add()//30
// add()//30

// //!?  function with parameter and without return value
// function add(a,b){
//     let sum=a+b
//     console.log(a+"+"+b+"="+sum);
// }
// add(10,20)//30
// add(25,50)//75

// function demo(a){
//     console.log("a= "+a);
// }
// demo("hai")//hai
// demo(true)//true
// demo(100)//100
// demo()//undefined

// //todo : example 5
// function myname(fnm,lnm){
//     console.log("Sir name is "+fnm+" "+lnm);
//     console.log("Sir name is",fnm,lnm);

//     //!Interpolation
//     console.log(`Sir name is ${fnm} ${lnm}`);
// }
// myname("Sheeraz","Khan")
// myname("salman","khan")

// function printDetails(fnm,lnm,age,place,degree,stream){
//     //!Interpolation
//     console.log(`my name is ${fnm} ${lnm} and age is ${age} and i live in ${place} and i have completed my ${degree} in the stream of ${stream}`);
// }
// printDetails("huma","r",5,"bangalore","B.E","CSE")
// printDetails("dingu","j",10,"hebbal","B.E","CSE")

//!passing default value for the parameter
// function fun(x=100){
//     console.log(x);
// }
// fun() //? 100
// fun(420) //? 420

//! 28/06/2024
// //todo:example
// function fun(a,b,c=420){
//     b='is'
//     console.log(a,b,c);
// }
// fun('Dinga') //? Dinga is 420

//? function without parameter and with return value

// function add(){
//     let a=10
//     let b=20
//     let sum=a+b
//     // console.log("addition of a and b is: " +sum);
//    //return sum
//    return `${a} + ${b}= ${sum}`
// }
// let x1=add()
// console.log("addition of a and b is: " +x1);

//? function with parameter and return value
// function add(a,b) {
//    let sum=a+b
//     return `${a}+${b} = ${sum}` 
// }
// let res=add(100,200)
// console.log(res);

//todo : program to check even or odd number by using general function with parameter and return value
// function evenOrOdd(num) {
//    return (num%2==0)?`${num} is even` :`${num} is odd`;   
// }
// let res=evenOrOdd(10)
// console.log(res);//? 10 is even

//todo: program to print even numbers from 25-50 by using general function with parameter and without return value

// function even(a,b) {
//     for(let i=a;i<=b;i++){
//         if(i%2==0)
//             console.log(i);
//         }
// }
//     even(25,50)
    
//? to take user input in 



// function myname() {
//     let fname=prompt("enter first name:")
//     let lname=prompt("enter last name:")

//     console.log(`my name is ${fname} ${lname}`); 
// }
// myname()

//? instead of console we are giving alert using alert

// function myname() {
//     let fname=prompt("enter first name:")
//     let lname=prompt("enter last name:")

//     alert(`my name is ${fname} ${lname}`); 
// }
// myname()

//? use number inbuilt for doing addition or else it will consider as string in prompt
// function add() {
//     let num1=Number(prompt("enter num1"))
//     let num2=Number(prompt("enter num2"))

//     let sum=num1+num2
//     console.log(`${num1} + ${num2}= ${sum}`);
//     //console.log(typeof num1, typeof num2);
// }
// add()

//? by using parameter for number inbuilt
//? by using return value for number inbuilt
// function add(n1,n2) {
//     let sum=n1+n2
//     //console.log(`${n1} + ${n2}= ${sum}`);
//     //console.log(typeof num1, typeof num2);
//     return (`${n1} + ${n2}= ${sum}`);
// }
// let num1=Number(prompt("enter num1"))
// let num2=Number(prompt("enter num2"))
// //  let x=add(num1,num2)
// //  console.log(x);
//  console.log(add(num1,num2)); //? we are making code shorter by not storing

//  function foo(a,b) {
//     return 100
//  }
//  foo()
 
//! 29/06/2024
//?
//! Anonymous function

// we are not using functionName we are storing it in variable in anonymous function

//! function without parameter and without return value
// let fun=function() {
//    console.log("hello");
// }
// fun()

//! function with parameter and without return value
// let fun=function(fnm) {
//    console.log("hello "+fnm);
// }
// fun('Dinga')

//! function without parameter and with return value
// let fun11=function() {
//    let fnm="huma"
//   // console.log("hello "+fnm);
//    return fnm
// }
// let x=fun11()
// console.log("x= "+ x);

//!function with parameter and with return value
// let fun12=function(fnm) {
//    //console.log("hello "+fnm);
//    return fnm
// }
// let x1=fun12("huma")
// console.log("x= "+ x1);

//?
//! Arrow Functions

//! function without parameter and without return value
// let fun1=()=>{
//    console.log("hai");
// }
// fun1()//hai

//! function with parameter and without return value
// let fun1=(fnm)=>{
//    console.log("hai"+fnm);
// }
// fun1("huma")//hai huma

//! function without parameter and with return value
// let fun1=()=>{
//    let a=20
//    return a
// }
// let x=fun1()
// console.log(x);//20

//!function with parameter and with return value
// let fun1=(a)=>{
//    return a
// }
// let x=fun1(20)
// console.log(x);//20


//! 01/07/2024
//todo: write a program to print even numbers from 20 to 30 by using arrow function with parameter without return value
// let even=(a,b)=>{
//    for(let i=a;i<=b;i++){
//       if(i%2==0){
//          console.log(i);
//       }
//    }
// }
// even(20,30)//20 22 24 26 28 30

//todo: program to check even or odd number by using arrow function with parameter and return value
// let evenOrOdd=(a)=>{
//    if(a%2==0){
//       return a+"is even"
//    }
//    else{
//       return a+" is odd"
//    }
  
// }

// let x=evenOrOdd(10)
// console.log(x);// 10 is even


//? special behaviour of arrow function

// let fun=a=>{
//    console.log(a);
// }
// fun("Dinga")//Dinga

// let foo=_=>{
//    console.log("hi iam in arrow functions"+_);
// }
// foo("Dingi")//hi iam in arrow functionsDingi



//todo: Addition
// let add=(a,b)=>{
//    return `${a} + ${b}= ${a+b}`
// }
// let res=add(100,200)
// console.log(res)

//? without using parentesis and return also we can ise to write smaller code
// let add=(a,b)=>
//  `${a} + ${b}= ${a+b}`// can be in one line or this line
// let res=add(100,200)
// console.log(res)

// let add=(a,b)=>`${a} + ${b}= ${a+b}`
// console.log(add(100,200))//100+200=300 //? to shorten the code we r using directly
// console.log(add(10,20))//10+20=30

// let fun=(myname)=>{
//    return `my name is ${myname}`
// }
// let x=fun("Dinga")
// console.log(x);

//? example
// let fun=myname=>
//   `my name is ${myname}`
// console.log(fun("Dinga"));

//! 02/07/2024
//! self invoking function
//? we can call inside and outside () in generalfunction
// (function fun() {
//   console.log("hello"); 
// }
// ())//hello

// (function fun() {
//   console.log("hello"); 
// }
// )();//hello

//? anonymous function  ,inside and outside we can call
// (function () {
//   console.log("hello"); 
// }
// ())//hello

// (function () {
//   console.log("hello"); 
// }
// ) ()//hello

//? arrow function outside only if we call it will work
// (
//   ()=>{
//     console.log("bye");
//   }
// )
// (); //bye   //?shld give ; orelse error to do next one

// (
//   ()=>{
//      console.log("welcome");
//  }
// )
// (); // welcome

//! with parameter
// (
//   (a,b)=>{
//     console.log(a+b);
//   }
// )
// (100,200);//300

//! with return value
// (()=>{
//   return "welcome"
// })
// ();//nothing




//? use like this for return value
// let x=(
//   ()=>{
//     return "welcome"
//   }
// )
// ()
// console.log(x);//welcome 

// //? reducing code
// //! with parameter and return value
// //? example1
//  let x=(
//   (msz)=>{
//    return msz
//   }
//  )
// ("welcome")
// console.log(x);

//? example 2 reduced code
// console.log((msz=> msz)("welcome"));

//!callback function
// function num(){
//   return 100;
// }
// //console.log("num() = "+ num());
// function sum(a,b) {
//   let res=a+b
//   console.log(res);
// }
// sum(num(),200);

//! Higher order function and call back function
// let surname=function(){
//   return "Khan"
// }

// let fullname=function(fnm,lnm) {
//   let res=`my name is ${fnm} ${lnm}`
//   console.log(res);
  
// }
// fullname("sheeraz",surname())
// fullname("salman",surname())

//todo:example
// let sum=function(a,b) {
//   let res=a+b()
//   console.log(res);
// }
// sum(200,function(){
//   return 100
// })//300


