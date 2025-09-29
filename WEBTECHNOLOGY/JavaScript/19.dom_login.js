let loginPage=(e)=>{
    e.preventDefault();

    let userInput=e.target[0];
    let pswdInput=e.target[1];

    if(userInput.value==='huma' && pswdInput.value==='123456'){
        window.location='./dom_welcome.html'
    }
    else{
        console.error("Invalid Credentials")
      
        let err='solid 2px red';
userInput.style.border=err;
pswdInput.style.border=err;

    }
}

//  //! 18/07/20------------------------------
// let err='solid 2px red';
// if(userInput.value==="" || pswdInput.value===null){
    
//     userInput.style.border=err
// }
// else if(pswdInput.value===""||pswdInput.value===null){
//     pswdInput.style.border=err
// }



