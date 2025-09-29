//todo: example program :WAP  to find largest number from this list
//? 25,64,4,0,36,40,16,100,9,1,81
// let large=Math.max(25,64,4,0,36,40,16,100,9,1,81)
//     console.log(large); //? 100

//     let small=Math.min(25,64,4,0,36,40,16,100,9,1,81)
//     console.log(small); //? 0

//? example
// function num(...arr) { //? rest used in parameter
//     console.log(arr);//? [25, 64, 4, 0, 36, 40, 16, 100, 9, 1, 81]

//     let large=Math.max(...arr) //? spread used
//     console.log(large);//? 100

//     console.log(Math.min(...arr));//? 0  //? spread has been used
    
// }
// num(25,64,4,0,36,40,16,100,9,1,81)

//!----------------Math Functions-------------------------------------
// console.log(Math.PI);//? 3.14
// console.log(Math.sqrt(25));
// console.log(Math.pow(2,3));
// document.writeln("2<sup>3</sup>= " +Math.pow(2,3))

// console.log(Math.floor(255.36));//? 255
// console.log(Math.floor(420.95));//? 420

// console.log(Math.ceil(250.36));//? 251
// console.log(Math.ceil(100.01));//?  101

// console.log(Math.round(250.40));//? 250
// console.log(Math.round(250.50));//? 251
// console.log(Math.round(250.49));//? 250

//!
// console.log(Math.random());
// console.log(Math.random()*10);
// console.log(Math.random()*100);
// console.log(Math.random()*1000);
// console.log(Math.random()*10000);

//?
let otp=Math.random()*10000
console.log(Math.floor(otp));

