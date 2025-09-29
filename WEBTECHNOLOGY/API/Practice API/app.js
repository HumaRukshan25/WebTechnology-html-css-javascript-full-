//! 12/09/2024 ------------for understanding

let storeapi=fetch('https://fakestoreapi.com/products')
// console.log(storeapi);

let data=storeapi.then((resp)=>{
    // console.log(data);
    return resp.json()
   
    

})
data.then((elem)=>{
    console.log(elem);
    
})