let divHs=document.getElementById("divHs")
let welcome,titele
titele=document.createElement("h1")
titele.textContent="טבלת השיאים שלנו"
divHs.appendChild(titele)

let audio=document.createElement("audio")
audio.setAttribute("src","../audio/applause.mp3")
divHs.appendChild(audio)
audio.play();

for(let i=0;i<4;i++)
    {
      for(let j=0;j<4;j++)
        {
          let btn1 = document.createElement("input")
          btn1.setAttribute("type", "button")
          btn1.setAttribute("id",i + "_" + j)
          btn1.setAttribute("data_i", i)
          btn1.setAttribute("data_j", j)
          btn1.setAttribute("value","                ")
          btn1.setAttribute("disabled", "disabled")
          divHs.appendChild(btn1)
          btn1.className = "btn1"
        }
        divHs.appendChild(document.createElement("br"))
    }


  document.getElementById(0 + "_" + 0).setAttribute("value","תאריך")
  document.getElementById(0 + "_" + 1).setAttribute("value","שיא")
  document.getElementById(0 + "_" + 2).setAttribute("value","שחקן")
  document.getElementById(0 + "_" + 3).setAttribute("value","רמה")
  document.getElementById(1 + "_" + 3).setAttribute("value","קל")
  document.getElementById(2 + "_" + 3).setAttribute("value","בנוני")
  document.getElementById(3 + "_" + 3).setAttribute("value","קשה")

  document.getElementById(1 + "_" + 0).setAttribute("value",localStorage.getItem("t1"))
  document.getElementById(1 + "_" + 1).setAttribute("value",localStorage.getItem("c1"))
  document.getElementById(1 + "_" + 2).setAttribute("value",localStorage.getItem("nc1"))

  document.getElementById(2 + "_" + 0).setAttribute("value",localStorage.getItem("t2"))
  document.getElementById(2 + "_" + 1).setAttribute("value",localStorage.getItem("c2"))
  document.getElementById(2 + "_" + 2).setAttribute("value",localStorage.getItem("nc2"))

  document.getElementById(3 + "_" + 0).setAttribute("value",localStorage.getItem("t3"))
  document.getElementById(3 + "_" + 1).setAttribute("value",localStorage.getItem("c3"))
  document.getElementById(3 + "_" + 2).setAttribute("value",localStorage.getItem("nc3"))


welcome = document.createElement("input")
welcome.setAttribute("type", "button")
welcome.setAttribute("value", "למשחק נוסף")
welcome.className="welcome1"
welcome.addEventListener("click",f_addGame)
divHs.appendChild(welcome)




function f_addGame()
{
    window.location = "../html/register.html"
}

