// //!----------- 23/07/2024
// let p=new Promise((res,rej)=>{
//     if(true){
//         res('promise is completed')
//     }
//     else{
//         rej('promise is not completed')
//     }
// })
// console.log(p);
// p.then((data)=>{
//     console.log(data);
// })
// p.catch((err)=>{
//     console.log(err);
// })

//!----
// let p=new Promise((res,rej)=>{
//     let rcb='LOSS'
//     if(rcb==='WON'){
//         res('E sala cup namde')
//     }
//     else{
//         rej('next sala cup namde')
//     }
// }).then((data)=>{
//     console.log(data);
// }).catch((err)=>{
//     console.log(err);
// })

//todo: async and await by using setTimeout

// let fun1=()=>{
//     return ("welcome")
// }
// let fun2=()=>{
//     return new Promise((res)=>{
//         setTimeout(()=>{
//             res('to')
//         },5000)
//     })
// }
// let fun3=()=>{
//     return ("mock")
// }

// let main=async()=>{
//     console.log(fun1());
//     console.log(await fun2());  
//     // console.log(fun2());  
//     console.log(fun3());
// }
// main();

// //!---------
// let res=document.getElementsByTagName('span')


//! 05/08/2024-------------------------------------------------------------------------------------------

let p=new Promise((res,rej)=>{
    if(true){
        res('selected')
    }
    else{
        rej('rejected')
    }

})

p.then((data)=>{
    console.log(data);
})
p.catch((data)=>{
    console.log(data);
})