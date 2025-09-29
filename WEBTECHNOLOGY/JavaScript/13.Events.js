//! 12/07/2024
function fun() {
    console.log("welcome");
    
}
// function printName() {

//     let name=prompt('enter ur name')
//     let dob=Number(prompt("ente the date of birth(YYYY)"))

//     let dateObj=new Date()
//     let age=dateObj.getFullYear()-dob

//   alert(`my name is ${name} & my age is ${age}`)
    
// }

function singleClick() {
    console.log("single");
    
}
function doubleClick() {
    console.log("not single");
    
}

//! 13/07/2024---------------------------------------------------------------------------------
//! keyboard events
function key1(){
    console.log('hello');
    console.log('hi');
}
function key2(){
    console.log('bye');
}
function key3() {
    console.log('welcome');
}
//! mouse events
function mouse1() {
    console.log('smile please');
    console.log('😀');
    
}

//! form submit event
function printName(e) {
    e.preventDefault()
    let fnm=e.target[0].value
    let lnm=e.target[1].value
    let dob=e.target[2].value
    // console.log(dob);
    // console.log(dob.slice(0,4));
    let dateObj=new Date()
    let age=dateObj.getFullYear()-dob.slice(0,4)
    console.log(`my name is ${fnm} ${lnm} and age is ${age}`)
    //?  console.log(e);
}