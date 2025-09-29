let loginPage=(e)=>{
    e.preventDefault();

    let userInput=e.target[0];
    let pswdInput=e.target[1];


let err='solid 1px red';
if(userInput.value==="" || userInput.value===null){
    
    userInput.style.border=err
}
else if(pswdInput.value===""||pswdInput.value===null){
    pswdInput.style.border=err
}
}



