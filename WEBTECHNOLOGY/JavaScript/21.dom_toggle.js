//! 19/07/2024---------------------------------------------------------

let onOff=()=>{
   let btn= document.getElementsByTagName('button')
    // console.log(btn[0].classList);

    // btn[0].classList.add('red')
    // btn[0].classList.remove('green')

    // btn[0].classList.toggle('red')
    // btn[0].classList.toggle('green')

   let x= btn[0].classList.toggle('off')
//    btn[0].innerText='OFF'
   // let y= btn[0].classList.toggle('on')
   // console.log(x,y);

   let text=btn[0].innerText;
   (text==='ON')? btn[0].innerText='OFF':btn[0].innerText='ON'

//?//!------------------------------------------------
//  btn[0].classList.toggle('green')
// btn[0].innerText='OFF'
//  btn[0].classList.toggle('red')

}

//!---------------------------------------------

//? to insert the data for the given tag by the user

let insertData=(e)=>{
    e.preventDefault()
   let tagname= e.target[0].value //? taking the input  tag name
   let data=e.target[1].value  //? taking input data for tag
   let newtag=document.createElement(tagname)//? creating tag for entered tag name
   newtag.innerText=data //? adding the text for created tag

   console.log(newtag);//? to get in console

   document.body.appendChild(newtag)//? to get in the page
}