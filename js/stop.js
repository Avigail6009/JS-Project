let divS=document.getElementById("divS")
let lstop=document.createElement("lable")//הגדרת lable
lstop.className="lbl"


let audio=document.createElement("audio")
audio.setAttribute("src","../audio/applause.mp3")
divS.appendChild(audio)
audio.play();

if(sessionStorage.getItem("w1")>sessionStorage.getItem("w2"))//כתיבת המנצח
lstop.textContent="המנצח המאושר הוא  "+sessionStorage.getItem("name1")
else
lstop.textContent="המנצח המאושר הוא  "+sessionStorage.getItem("name2")
divS.appendChild(lstop)

divS.addEventListener("mousemove",f_welcom)

function f_welcom(){
    
lstop.textContent=sessionStorage.getItem("name2")+"  צברה   "+sessionStorage.getItem("w2")+"   "+ "נקודות     "
divS.appendChild(lstop)
divS.addEventListener("mouseleave",f_welcom2)

}

function f_welcom2(){
    lstop.textContent=sessionStorage.getItem("name1")+"  צברה   "+sessionStorage.getItem("w1")+"   "+ "נקודות     "
    divS.appendChild(lstop)
    divS.addEventListener("mousemove",f_welcom3)
    }
    function f_welcom3(){
window.location = "../html/history.html" }
    
