// //! 18/06/2024
// let n=100
// console.log(n);//? 100
// console.log(typeof(n));//? number

// let s='Good morning'
// console.log(s); 
// console.log(typeof s);//? string

// let b=true
// console.log(b);
// console.log(typeof b);//? boolean

// let a;
// console.log(a); //? undefined
// console.log(typeof a); //? undefined

// let x =null;
// console.log(x); //? null
// console.log(typeof x);//? object


//!--------------------------
// //!Inbuilt Method
// //todo : number inbuilt method

// let n=Number(100)
// console.log(n);//100
// console.log(typeof n);//number

// let n1=Number(true)
// console.log(n1);//1
// console.log(typeof n1)//number

// let n2=Number('a')
// console.log(n2);//NaN
// console.log(typeof n2);//Number

// let hello;//undefined

// let n3=Number(hello)
// console.log(n3);//NaN
// console.log(typeof n3);//number


// let n4=Number(undefined)
// console.log(n4);//NaN
// console.log(typeof n4);//number


// let n5 =Number(null)
// console.log(n5);//0
// console.log(typeof n5);//number


//!---------------------------------
//todo:String()

// let s1=String('Hello')
// console.log(s1);//Hello
// console.log(typeof s1);//string

// let s2=String(100);//let s2='100'
// console.log(s2);//100
// console.log(typeof s2);//string

// let s3=String(true)//let s3='true'
// console.log(s3);//true
// console.log(typeof s3);//string

// let s4=String(undefined)
// console.log(s4);//undefined
// console.log(typeof s4);//string



//!-----------------------------------
//todo: Boolean
let b1=Boolean(true)
console.log(b1);//? true
console.log(typeof b1); //?boolean

let b2=Boolean('a')
console.log(b2);//? true
console.log(typeof b2);//? boolean

let b3=Boolean(!'abc')
console.log(b3); //?false

let b4=Boolean(!true)
console.log(b4);//?false

let bool=true
let b5=Boolean(!bool)
console.log(b5);//?false
console.log(typeof b5);//? boolean

let b6=Boolean(undefined)
console.log(b6);//?false

let b7=Boolean(null)
console.log(b7);//?false

let b8=Boolean(0)// expect 0 all the number 1 to infinity is true
console.log(b8);//?false