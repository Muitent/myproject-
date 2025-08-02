const dateInput = document.querySelector('input');
const converterBtn = document.querySelector('button')
const displayAge = document.querySelector('b')
const myDate = new Date();

converterBtn.addEventListener('click',(e)=>{
    e.preventDefault()
    
    if ((dateInput.value).split('-')[0] = " ") {
     alert("Please Enter Your Full Date")   
    }
   else{
    
    const newyearDate   = new Date((dateInput.value).split('-')[0])

    displayAge.innerText = myDate.getFullYear()-newyearDate.getFullYear()
   }


})