//! 11/07/2024-------------------------------------

function fun() {
    let fname=prompt("enter the username")
    alert(`my name is ${fname}`)
    
}
//fun()

function foo() {
    let bool=confirm("prepare for mock")
    if(bool){
        alert("attend mock")
    }
    else{
        alert("moye moye")
    }
    
}
// foo()

function popups() {
    let user= prompt("enter name")

    if(user===''||user===null){
        let bool=confirm("do you want to exit");
        bool?alert('thank you') : popups();
    }
    else{
        alert(`my name is ${user}`)
    }
}
 popups()