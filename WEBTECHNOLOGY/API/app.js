//! 24/07/2024--------------------------------

let apiUrl=fetch("https://api.github.com/users")
// console.log(apiUrl);
let data=apiUrl.then((resp)=>{  //? using  first time then we are converting  json to javascript object
    return(resp.json());
})
console.log(data);

//? using second time then we are collecting
data.then((githubUsers)=>{
    console.log(githubUsers);
})

//!---- 
//? to display on the web page  by id 

let root=document.getElementById('root');
data.then((arr)=>{
    //console.log(arr);
    arr.map((elem)=>{
        // console.log(elem);

        let {login,avatar_url}=elem
        console.log(`User Name: ${login},img: ${avatar_url}`);

        // root.innerText+=login;
        root.innerHTML+=`
        <div class=card>
       
        <div><img src=${avatar_url}></div>
         <div class=title  >${login}</div>
         
         
        </div>`

    })
})


// //!05/08/2024----------------------------------------------------------------------
// let apiurl=fetch("https://api.github.com/users")
// let data=apiurl.then((res)=>{
//     return res.json()
// })
// data.then((arr)=>{
//     console.log(arr);
// })