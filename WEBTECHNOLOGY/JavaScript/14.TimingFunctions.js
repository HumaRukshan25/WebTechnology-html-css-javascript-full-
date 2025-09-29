//! 13/07/2024
//! Timing function
function foo() {
    console.log('Happy weekend');
    
}

//!
let example1=()=> {
    setTimeout(()=>{
        console.log('Happy');
    },1000)
    setTimeout(()=>{
        console.log('weekend');
    },2000)
}

//! to print numbers from 0 to infinite
let count=1
function foo1() {
        console.log(count++);
}

let resetNum=()=>{
  count=1
}