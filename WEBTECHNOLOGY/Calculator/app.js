
let input=document.querySelector('input')
let getValue= (e)=>{
    //console.log(e.target.innerText);
    let btnVal=e.target.innerText;
    input.value+=btnVal;

}
let result=()=>{
    input.value=eval(input.value)
}
let empty=()=>{
    input.value=""
}

