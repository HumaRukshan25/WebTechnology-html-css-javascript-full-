function setImage(imageUrl) {
    document.body.style.backgroundImage = `url('${imageUrl}')`;
    document.body.style.backgroundRepeat='no-repeat';
    document.body.style.backgroundSize='contain'
   
}


let changeImage=()=>{
    let image=document.querySelector('#image')
    image.src='./images/walking-1.gif'
}

