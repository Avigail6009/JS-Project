
let divW=document.getElementById("divW")



let l4=document.createElement("lable")
l4.textContent=sessionStorage.getItem("hhh")
l4.className="lbl"
divW.appendChild(l4)
divW.addEventListener("mousemove",f_welcom)//
function f_welcom(){
    window.location = "../html/gaim.html"   
}