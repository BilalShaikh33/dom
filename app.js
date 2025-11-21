function showAlert(data){
    alert(data)
}

function alertName(){
    const userName = document.querySelector('#userName')
    console.log(userName.value)
}
function selectInput(e){
    e.style.backgroundColor ='gray'
    e.style.color ='white'
    e.style.fontSize ='20px'
    e.style.transition ='0.1s ease-in-out'

}
function unselectInput(e){
    e.style.backgroundColor ='white'
    e.style.color ='black'
    e.style.fontSize ='20px'
    e.style.margin ='20px'

}