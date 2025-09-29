//!-----22/07/2024
//!_________Scope of variables__________________
//todo:  statement block 
//? local and global scope

// if(true){
//     //!global scope
//     var a=10
//     //! local scope
//     let b=20
//     const c=30
//     console.log(a,b,c); //? 10 20 30
// }
// console.log(a);//? 10
// console.log(b);//?  b is not defined(error)

// //todo: function block
// function num() {
//     //! local scope
//     var a=100
//     let b=200
//     const c=300
//     console.log(a,b,c);//? 100 200 300

//     return b
// }
// let x=num()
// console.log(x);//? 200

//todo:  hositing
//todo: variable hositing
var a;//dec
a=100;//init
console.log(a);//? 100

b=200//init
var b;//dec
console.log(b);//? 200

let c;//dec
c=300;//init
console.log(c);//? 300

// d=400;//init
// let d;//dec
// console.log(d);//? cannot acess d before initilaization(error) reference error

//todo: function hoisting

fun() //? hello
function fun(){
    console.log('hello');
}

// x()
// var x=()=>{
//     console.log("hii");//? x is not a function (type error)
// }

//! *******very imporatant*******
//todo: Destructuring
//? Array and Object
//todo:  Array destructuring
// let place=['usa','swizerland','london','paris','canada']
// console.log(`my favourite place is ${place[1]}`);

// //? by using destructuring we ar unpacking the array elements by using distinct variable
// let [us,swis,lon,par,can]=place
// console.log(`my favourite place is ${us}`);
// console.log(`my favourite place is ${swis}`);

//todo: Object destructuring
// let person={
//     fnm:"dinga",
//     lnm:"raja",
//     dob:1990,
//     place:"goa"
// }
// console.log(person);
// console.log(`${person.fnm} ${person.lnm} is from ${person.place}`)

// //? by using destructuring we ar unpacking the object elements by using distinct variable
// let {fnm,lnm,place}=person
// console.log(`${fnm} ${lnm} is from ${place}`);


//todo: for-in and for-of
let arr=[100,200,300,400,500]
//? for understanding
// for(let i=0;i<arr.length;i++){
//     // console.log(i);
//     // console.log(arr[i]);
//     console.log(`arr[${i}]= ${arr[i]}`);
// }

// arr.map((elem,index)=>{
//     // console.log(elem);
//     console.log(index);

// })

//? for-in
for(let key in arr){
    console.log(key);
}

//? for-of
for(let key of arr){
    console.log(key);
}

//? using objects
let person={
    fnm:"dinga",
    lnm:"raja",
    dob:1990,
    place:"goa"
}

for(let key in person){
    console.log(key);
}
for(let key in person){
    console.log(`${key} =${person[key]}`);
}
