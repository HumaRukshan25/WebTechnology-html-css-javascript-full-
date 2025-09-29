//! 03/08/2024-------------

let loginPage=e=>{
    e.preventDefault();
    let username=e.target[0];
    let password=e.target[1];
    let crediential={
        user:"Dinga",
        pswd:"dinga420"

    }
    let {user,pswd}=crediential;

    if(username.value===user && password.value===pswd){
        window.location="./welcome.html";

    }
    else{
        let err="border:solid 2px red"
        username.style.cssText=err;
        password.style.cssText=err
    }
};

//! 06/08/2024----operators 

let arr=[10,20,[1,2,3],[4,5,6]]
console.log(arr.flat());