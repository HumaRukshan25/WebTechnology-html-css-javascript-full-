let login=(e)=>{
    e.preventDefault();
    let userIn=e.target[0];
    let pswdIn=e.target[1];

let err='solid 1px red';
if(userIn.value==="" || userIn.value===null){
    
    userIn.style.border=err

}
else if(pswdIn.value===""||pswdIn.value===null){
    pswdIn.style.border=err
}
}
