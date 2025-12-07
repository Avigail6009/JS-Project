let divR = document.getElementById("divR")//הdivR יכיל את השמות בhtml
let name1//השחקן הראשון
let name2//השחקן השני
let phon1//פלאפון שחקן ראשון
let phon2//פלאפון שחקן שני
let welcome//כפתור הכניסה
let style//העיצוב
let titel//הקוטרת
let play = []//מערך של כל המשחקים
let winer=[]//מערך עזר למנצחים
let hhh//הגדרת ברוכים הבאים או השבים

titele=document.createElement("h1")
titele.textContent="'Smyle card'  ברוכים הבאים למשחק הזיכרון"
divR.appendChild(titele)
//הגדרת הכנסת שם ראשון
name1 = document.createElement("input")
name1.setAttribute("type", "text")
name1.setAttribute("placeholder", "הכנס שם שחקן ראשון")
name1.setAttribute("reqayer", "reqayer")
divR.appendChild(name1)
name1.className = "name1"
divR.appendChild(document.createElement("br"))
//הגדרת פלאפון ראשון
phon1 = document.createElement("input")
phon1.setAttribute("type", "text")
phon1.setAttribute("placeholder", "הכנס פלאפון שחקן ראשון")
phon1.className = "name1"
divR.appendChild(phon1)
divR.appendChild(document.createElement("br"))
//הגדרת הכנסת שם שני
name2 = document.createElement("input")
name2.setAttribute("type", "text")
name2.setAttribute("placeholder", "כנס שם שחקן שני")
name2.className = "name1"
divR.appendChild(name2)
divR.appendChild(document.createElement("br"))
//הגדרת הכנסת פלאפון שני
phon2 = document.createElement("input")
phon2.setAttribute("type", "text")
phon2.setAttribute("placeholder", "הכנס פלאפון שחקן שני")
phon2.className = "name1"
divR.appendChild(phon2)
divR.appendChild(document.createElement("br"))
//זימון הפונקציות
name1.addEventListener("blur", f_nameFull1)
name2.addEventListener("blur", f_nameFull2)
name1.addEventListener("keypress", f_nameNoNum)
name2.addEventListener("keypress", f_nameNoNum)
phon1.addEventListener("keypress", f_phonNoTav)
phon2.addEventListener("keypress", f_phonNoTav)
phon1.addEventListener("blur", f_lenghtPhon1)
phon2.addEventListener("blur", f_lenghtPhon2)
name1.focus()
//פונקציה הבודקת אם הכניסו שם ראשון
function f_nameFull1() {
  if (name1.value.length == "")
    name1.focus()
}
//פונקציה הבודקת אם הכניסו שם שני
function f_nameFull2() {
  if (name2.value.length == "")
    name2.focus()
}
//פןנקציה הבודקת שאורך הפלאפון הראשון לא קטן מ10
function f_lenghtPhon1() {
  if (phon1.value.length < 10)
    phon1.focus()
}
//פןנקציה הבודקת שאורך הפלאפון השני לא קטן מ10
function f_lenghtPhon2() {
  if (phon2.value.length < 10)
    phon2.focus()
}
//פונקציה הבודקת שהשם ללא מספרים
function f_nameNoNum() {
  if (!(event.keyCode < 48 || event.keyCode > 57))
    event.preventDefault()
}
// ושהתו הראשון 0 והשני 5ושהפאלאפון לא גדול מ10 פונקציה הבודקת אם לא מכניסים אותיות בטלפון
function f_phonNoTav() {
  if(phon1.value.length==0 && event.keyCode!=48 || phon1.value.length==1 && event.keyCode!=53)
    event.preventDefault()
  if(phon1.value.length==10 && phon2.value.length==0 && event.keyCode!=48 || phon2.value.length==1 && event.keyCode!=53)
    event.preventDefault()
  if (event.keyCode < 48 || event.keyCode > 57)
    event.preventDefault()
  if (phon1.value.length == 10)
    name2.focus()
  if (phon2.value.length > 10)
    event.preventDefault()
}

divR.appendChild(document.createElement("br"))
a = document.createElement("h3")
a.textContent = "? עם איזה קלפים תרצו לשחק"
a.className = "h3"
divR.appendChild(a)
divR.appendChild(document.createElement("br"))
//הגדרת בחירת עיצוב הקלפים
style1 = document.createElement("input")
style1.setAttribute("type", "button")
style1.setAttribute("id", "style1")
style1.setAttribute("value", "Game")
style1.className = "style1"
divR.appendChild(style1)
style1.addEventListener("click", f_style)

style2 = document.createElement("input")
style2.setAttribute("type", "button")
style2.setAttribute("value", "Game")
style2.setAttribute("id", "style2")
style2.className = "style2"
divR.appendChild(style2)
style2.addEventListener("click", f_style)


style3 = document.createElement("input")
style3.setAttribute("type", "button")
style3.setAttribute("id", "style3")
style3.setAttribute("value", "Game")
style3.className = "style3"
divR.appendChild(style3)
style3.addEventListener("click", f_style)


b = document.createElement("h3")
b.textContent = ": לבחירתכם 3 רמות קושי למשחק"
b.className = "h3"
divR.appendChild(b)

//הגדרות בחירת רמה
btn = document.createElement("input")
btn.setAttribute("type", "button")
btn.setAttribute("value", "קל")
btn.setAttribute("id","btn")
divR.appendChild(btn)
btn.className = "rama"
btn.addEventListener("click", f_choose)

btn1 = document.createElement("input")
btn1.setAttribute("type", "button")
btn1.setAttribute("value", "בינוני")
btn1.setAttribute("id","btn1")
btn1.className = "rama"
divR.appendChild(btn1)
btn1.addEventListener("click", f_choose)


btn2 = document.createElement("input")
btn2.setAttribute("type", "button")
btn2.setAttribute("value", "קשה")
btn2.setAttribute("id","btn2")
btn2.className = "rama"
divR.appendChild(btn2)
btn2.addEventListener("click", f_choose)

//שמירת הרמה הנבחרת
function f_choose() {
  localStorage.setItem("Gaim", event.srcElement.value)//הערך נשמר בזמני 
  document.getElementById( event.srcElement.getAttribute("id")).setAttribute("disabled", "disabled")
}
divR.appendChild(document.createElement("br"))

//הגדרת כפתור הכניסה
welcome = document.createElement("input")
welcome.setAttribute("type", "button")
welcome.setAttribute("value", "כניסה")
welcome.className="welcome"
welcome.addEventListener("click",f_start1)
// welcome.addEventListener("click", f_enter)
divR.appendChild(welcome)


// function f_enter() {
//   if (name1.value != "" && name2.value != "" && phon1.value != "" && phon2.value != "")
//     window.location = "../html/gaim.html"
//   else
//     alert("נא מלא את השדות הרקים")
// }

// שומרת נתונים
function f_start1() {
  
  if (name1.value != "" && name2.value != "" && phon1.value != "" && phon2.value != "") {

    let p1 = {
      "id": play.length, "name1": name1.value, "phon1": phon1.value,
      "name2": name2.value, "phon2": phon2.value, " choose": null, "win": null
    }
    //חובה בשימוש בפעם הראשונה בלבד
play.push(p1)
let g1 = JSON.stringify(play)  //stringחשוב מאוד!!!!!!!!!!!!!!!!!! המרה לs 
    localStorage.setItem("play", g1)//JSON-שמירת ה
   
sessionStorage.setItem("name1", name1.value)//שמירה זמנית
sessionStorage.setItem("name2", name2.value)
sessionStorage.setItem("phon1", phon1.value)
sessionStorage.setItem("phon2", phon2.value)

  let play1 = localStorage.getItem("play")
    let x = JSON.parse(play1)//המרה חוזרת למערך
    x.push(p1)
let n=0
    // let winer=[]//מערך עזר למנצחים
 for(let i=1;i<x.length;i++){
  if(x[i].phon1==sessionStorage.getItem("phon1") && x[i].phon2==sessionStorage.getItem("phon2")){
  let win1={"במשחק":winer.length+1,"win":x[n].win}
 winer.push (win1)
 n=n+1
 }
}
  let winer2 = JSON.stringify(winer)  //stringחשוב מאוד!!!!!!!!!!!!!!!!!! המרה לs 
    localStorage.setItem("winer", winer2)//JSON-שמירת ה

    for (let i = 0; i < x.length; i++) {
      if (x[i].phon1 ==sessionStorage.getItem("phon1") && x[i].phon2 == phon2 .value||
        x[i].phon1 == phon2.value && x[i].phon2 == phon1.value)
        hhh="!!ברוכים השבים"
    }
    if (hhh!="!!ברוכים השבים")
      hhh="!!ברוכים הבאים"
    //settimeout(f_hhh(),"300")//פעם אחת-3שניות
    let l4=document.createElement("lable")
 l4.textContent=hhh
//  divR.appendChild(l4)
 let g = JSON.stringify(x)  //stringחשוב מאוד!!!!!!!!!!!!!!!!!! המרה לs 
    localStorage.setItem("play", g)//JSON-שמירת ה 
    
 
}
if (winer.length>1)
  hhh="!!ברוכים השבים"
  else
    hhh="!!ברוכים הבאים"
    sessionStorage.setItem("hhh",hhh)
window.location = "../html/welcome.html" 
}

// שמירת העיצוב הנבחר
function f_style() {
  style = event.srcElement.getAttribute("id")
  sessionStorage.setItem("style", style)
  document.getElementById(style).setAttribute("disabled", "disabled")
}


