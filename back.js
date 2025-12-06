const theme= document.getElementById('mode')
const body=document.querySelector('body')

theme.addEventListener("click",()=>{
    
    body.classList.toggle('dark')
    if(body.classList=="dark"){
    theme.innerHTML="dark mode"
    theme.style.backgroundColor='orangered'
}
    else{
        body.classList!=='dark'
        theme.innerHTML="light mode"
        theme.style.backgroundColor='blue'
    }

})




/*const theme= document.getElementById('mode')
const body=document.querySelector('body')
theme.addEventListener("click",changeTheme)
function changeTheme(){
    body.classList.toggle('dark')
    if(body.classList=="dark"){
    theme.innerHTML="dark mode"
    theme.style.backgroundColor='red'
}
    else{
        body.classList!=='dark'
        theme.innerHTML="light mode"
        theme.style.backgroundColor='blue'
    }
}*/









/*let modebtn = document.getElementById("mode")
let body = document.getElementsByTagName("body");
let mode = "light";

modebtn.addEventListener("click", () => {
    if (mode === "light") {
        mode = "dark"
        body.classList.add("dark");

    }
    else {
        mode = "light"
    }
    console.log(mode);
    body.classList.add("light");

});*/

