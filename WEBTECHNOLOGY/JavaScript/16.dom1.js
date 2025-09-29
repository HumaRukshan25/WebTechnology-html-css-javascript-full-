//! 15/07/2024----------------------------------------

let changeContent=()=>{
    let selectedElem=document.getElementById('msg')
    console.log(selectedElem.innerText);

    selectedElem.innerText='Good AfterNoon'
    selectedElem.style='color:red; background:yellow'
}

let x=()=>{
    let text=document.getElementsByClassName('text')
    console.log(text);//? HTMLCollection(3)
    console.log(text[0]);//? <div class="text">Jspider</div>
    console.log(text[0].innerText);//? Jspider
    
   text[0].style='font-weight:bold; color:orange'

}