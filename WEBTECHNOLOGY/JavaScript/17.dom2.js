//! 16/07/2024--------------------------------------------------------------------------

let changeContent=()=>{
    let container=document.getElementsByClassName('box1')
    container[0].innerText='welcome';
    container[0].style.cssText='font-sise:25px;'

    container[1].style.cssText=`color:red;
    background:yellow;`

    container[2].style.cssText=`border-radius:50%;`
}

let doubleClick=()=>{
    let container=document.getElementsByClassName('box1')

    container[0].innerText='HIII..........';
    container[0].style.cssText='font-sise:30px;'

    container[1].style.cssText=`color:red;
    background:red;`

    container[2].style.cssText=`border-radius:0%;`

}

//!-------------- on off
let onOff=()=>{
    let btn1=document.getElementById('btn')
    let text=btn1.innerText;
    (text==='ON')?btn1.innerText='OFF' : btn1.innerText='ON'
}

//! day and night mode

let dayNight=()=>{
    let dayNightBtn=document.getElementById('dayNightBtn')
    let body=document.getElementsByTagName('body')
    let btnName=dayNightBtn.innerText
    if(btnName==='Day'){
        dayNightBtn.innerText='Night';
        body[0].style.cssText=`background:black; color:white`
    }
    else{
        dayNightBtn.innerText='Day'
        body[0].style.cssText=`background:white; color:black`
    }
}


//! display color ----------------assignment

        
 let colorMode = () => {
 // let Color = prompt("Enter background color:");
// let body = document.getElementsByTagName('body')[0];
// body.style.background=Color

// //? shortern code
document.body.style.background=prompt("enter color")
           
            }

            //! 18/07/20
let changeImage=()=>{
    let image=document.querySelector('#image')
    //or
   // let image=document.getElementById('image')
    image.src='./images/walking-1.gif'
}


