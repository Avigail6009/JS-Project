let myDiv = document.getElementById("myDiv")//הדיב המרכזי
let btn//כפתורי הקלפים
let divTbl=document.getElementById("divTbl")//הדיב שמכיל את טבלת הנקודות
let n1 = sessionStorage.getItem("name1")//שם השחקן הראשון
let n2 = sessionStorage.getItem("name2")//שם השחקן השני
let lable = document.getElementById("myLable")//התגית של קוטרת של מי התור
let s=0//סכום הנקודות

let i//מיקום הכרטיס שורה
let j//מיקום הכרטיס עמודה
let count = 0//כמות הכרטיסים שפתוחים
let a//התמונה בכרטיס הראשון שנפתח
let b//התמונה בכרטיס השני שנפתח
let aPlace//ה id בקלף ראשון
let bPlace//ה id בקלף שני
let r//משתנה הרנדום

//הגדרת התאריך
let d=new Date()
// let day=d.getDate()
// console.log(d);
// let month=d.getMonth()
// let year=d.getFullYear()
let dd

lable.textContent="  התור של:"+" "+n1//של מי התור

let w1=0,w2=0//הנקודות של כל אחד
//הכנסת הנקודות לזיכרון זמני
sessionStorage.setItem("w1",w1)
sessionStorage.setItem("w2",w2)

//הגדרת הג'יסונים של התמונות בקלפים
let card1 = [{ "id": "0", "type": "😀" }, { "id": 1, "type": "😀" },
{ "id": 2, "type": "🤣" }, { "id": 3, "type": "🤣" }
  , { "id": 4, "type": "😅" }, { "id": 5, "type": "😅" }, { "id": 6, "type": "😊" }, { "id": 7, "type": "😊" },
{ "id": 8, "type": "😍" },
 { "id": 9, "type": "😍" }, { "id": 10, "type": "😗" }, { "id": 11, "type": "😗" }
  , { "id": 12, "type": "☺" }, { "id": 13, "type": "☺" }, { "id": 14, "type": "🤩" }, { "id": 15, "type": "🤩" }
  , { "id": 16, "type": "😐" }, { "id": 17, "type": "😐" }, { "id": 18, "type": "🙄" }, { "id": 19, "type": "🙄" }
  , { "id": 20, "type": "😥" }, { "id": 21, "type": "😥" },
{ "id": 23, "type": "😯" }, { "id": 24, "type": "😯" }
];

let card2 = [{ "id": "0", "type": "😀" }, { "id": 1, "type": "😀" },
{ "id": 2, "type": "🤣" }, { "id": 3, "type": "🤣" }
  , { "id": 4, "type": "😅" }, { "id": 5, "type": "😅" }, { "id": 6, "type": "😊" }, { "id": 7, "type": "😊" },
{ "id": 8, "type": "😍" }, { "id": 9, "type": "😍" }, { "id": 10, "type": "😗" }, { "id": 11, "type": "😗" }
  , { "id": 12, "type": "☺" }, { "id": 13, "type": "☺" }, { "id": 14, "type": "🤩" }, { "id": 15, "type": "🤩" }
  , { "id": 16, "type": "😐" }, { "id": 17, "type": "😐" }, { "id": 18, "type": "🙄" }, { "id": 19, "type": "🙄" },
{ "id": 20, "type": "😥" }, { "id": 21, "type": "😥" },
{ "id": 23, "type": "😯" }, { "id": 24, "type": "😯" }
  , { "id": 25, "type": "😁" }, { "id": 26, "type": "😁" }, { "id": 27, "type": "😃" }, { "id": 28, "type": "😃" },
{ "id": 29, "type": "😆" }, { "id": 30, "type": "😆" }, { "id": 31, "type": "😋" }
  , { "id": 32, "type": "😋" }, { "id": 33, "type": "😘" }, { "id": 34, "type": "😘" }, { "id": 35, "type": "😙" }
  , { "id": 36, "type": "😙" }, { "id": 37, "type": "🙂" },{ "id": "38", "type": "🤔" }, { "id": 39, "type": "🤔" }, { "id": 22, "type": "🙂" }
];

let card3 = [{ "id": "0", "type": "😀" }, { "id": 1, "type": "😀" },
{ "id": 2, "type": "🤣" }, { "id": 3, "type": "🤣" }
  , { "id": 4, "type": "😅" }, { "id": 5, "type": "😅" }, { "id": 6, "type": "😊" }, { "id": 7, "type": "😊" },
{ "id": 8, "type": "😍" }, { "id": 9, "type": "😍" }, { "id": 10, "type": "😗" }, { "id": 11, "type": "😗" }
  , { "id": 12, "type": "☺" }, { "id": 13, "type": "☺" }, { "id": 14, "type": "🤩" }, { "id": 15, "type": "🤩" }
  , { "id": 16, "type": "😐" }, { "id": 17, "type": "😐" }, { "id": 18, "type": "🙄" }, { "id": 19, "type": "🙄" },
{ "id": 20, "type": "😥" }, { "id": 21, "type": "😥" },
{ "id": 23, "type": "😯" }, { "id": 24, "type": "😯" }
  , { "id": 25, "type": "😁" }, { "id": 26, "type": "😁" }, { "id": 27, "type": "😃" }, { "id": 28, "type": "😃" },
{ "id": 29, "type": "😆" }, { "id": 30, "type": "😆" }, { "id": 31, "type": "😋" }
  , { "id": 32, "type": "😋" }, { "id": 33, "type": "😘" }, { "id": 34, "type": "😘" }, { "id": 35, "type": "😙" }
  , { "id": 36, "type": "😙" }, { "id": 37, "type": "🙂" }, { "id": 22, "type": "🙂" },
{ "id": "38", "type": "🤔" }, { "id": 39, "type": "🤔" },
{ "id": 40, "type": "😑" }, { "id": 41, "type": "😑" }
  , { "id": 42, "type": "😏" }, { "id": 43, "type": "😏" }, { "id": 44, "type": "😮" }, { "id": 45, "type": "😮" },
{ "id": 46, "type": "😪" }, { "id": 47, "type": "😪" }, { "id": 48, "type": "😂" }, { "id": 49, "type": "😂" }
  , { "id": 50, "type": "😄" }, { "id": 51, "type": "😄" }, { "id": 52, "type": "😉" }, { "id": 53, "type": "😉" }
  , { "id": 54, "type": "😎" }, { "id": 55, "type": "😎" }, { "id": 56, "type": "🥰" }, { "id": 57, "type": "🥰" },
{ "id": 58, "type": "😚" }, { "id": 59, "type": "😚" },
{ "id": 60, "type": "🤗" }, { "id": 61, "type": "🤗" }
  , { "id": 62, "type": "🤨" }, { "id": 63, "type": "🤨" }, { "id": 64, "type": "😶" }, { "id": 65, "type": "😶" },
{ "id": 66, "type": "😣" }, { "id": 67, "type": "😣" }, { "id": 68, "type": "🤐" }
  , { "id": 69, "type": "🤐" }, { "id": 70, "type": "😫" }, { "id": 71, "type": "😫" }, { "id": 72, "type": "🥱" }
  , { "id": 73, "type": "🥱" }, { "id": 74, "type": "😛" }, { "id": 75, "type": "😛" },
{ "id": 76, "type": "😴" }, { "id": 77, "type": "😴" }, { "id": 78, "type": "😜" }
  , { "id": 79, "type": "😜" }
]; let card

//שולח למשחק ברמה הנבחרת
if (localStorage.getItem("Gaim") == "קל")
  card = card1
else if (localStorage.getItem("Gaim") == "בינוני")
  card = card2

else if (localStorage.getItem("Gaim") == "קשה")
  card = card3

// //רנדום
for (let i = 0; i < card.length; i++)
{
  r = Math.random() * (card.length - 1)
  let temp = card[i].type
  let t2 = card[Math.round(r)].type
  card[i].type = t2
  card[Math.round(r)].type = temp
}

//כרטיסים+זימון לפונקציה לכפתור בניית לוח המשחק
for (let i = 0; i < card.length / 8; i++)
{

  for (let j = 0; j < card.length / (card.length / 8); j++) {
    btn = document.createElement("input")
    btn.setAttribute("type", "button")
    btn.setAttribute("id", "btn_" + i + "_" + j)
    btn.setAttribute("value", "Game")
    btn.setAttribute("data_i", i)
    btn.setAttribute("data_j", j)
    //הגדרת העיצוב לפי הנבחר
    if (sessionStorage.getItem("style") == "style1")
      btn.className = "style1"
    else if (sessionStorage.getItem("style") == "style2")
      btn.className = "style2"
    else
      btn.className = "style3"
    myDiv.appendChild(btn)
    btn.addEventListener("click", f_Game)
  }
  myDiv.appendChild(document.createElement("br"))

}

//בודקת את הערכים בכרטיסים את כמות הכרטיסים הפתוחים ושולחת לפונקציה של בדיקה
function f_Game()
 {
  if (event.srcElement.value == "Game" && count<2) {
    i = event.srcElement.getAttribute("data_i")
    j = event.srcElement.getAttribute("data_j")
    if (event.srcElement.value == "Game" && count < 2) {
      count++
      event.srcElement.value = card[(parseInt(i * (card.length) / (card.length / 8)) + parseInt(j))].type
      if (count == 1) {
        aPlace = "btn_" + i + "_" + j
        a = document.getElementById("btn_" + i + "_" + j).value
      }
        if (count == 2) 
          {
           console.log(event.srcElement.value)
           bPlace = "btn_" + i + "_" + j
           b = document.getElementById("btn_" + i + "_" + j).value
           document.getElementById("btn_" + i + "_" + j).addEventListener("blur", f_hapend)
           b = document.getElementById("btn_" + i + "_" + j).value
        }
    }  
  }
}

//פונקציה הבודקת אם הכרטיסים תואמים
function f_hapend() {
  if(count==2){
  if (a == b) {
    if(lable.textContent=="  התור של:"+" "+n1)
      {
      w1=w1+1
      sessionStorage.setItem("w1",w1)
      document.getElementById(aPlace).value=n1
      document.getElementById(bPlace).value=n1
      document.getElementById(1 + "_" + 0).setAttribute("value",sessionStorage.getItem("w1"))
}
else 
{ w2=w2+1
  sessionStorage.setItem("w2",w2)
  document.getElementById(aPlace).value=n2
  document.getElementById(bPlace).value=n2
  document.getElementById(2 + "_" + 0).setAttribute("value",sessionStorage.getItem("w2"))}
  document.getElementById(aPlace).setAttribute("disabled", "disabled")
  document.getElementById(bPlace).setAttribute("disabled", "disabled")
    let audio=document.createElement("audio")
    audio.setAttribute("src","../audio/bisyun.mp3")
    myDiv.appendChild(audio)
    audio.play();
    count = 0
  }
  else {
    document.getElementById(aPlace).value = "Game"
    document.getElementById(bPlace).value = "Game"
    let audio=document.createElement("audio")
    audio.setAttribute("src","../audio/Bang.wav")
    myDiv.appendChild(audio)
    audio.play();
  }
  count = 0
  // a = "a"
  // b = "b"
  // aPlace = "ap"
  // bPlace = "bp"
  if (lable.textContent=="  התור של:"+" "+n1)
    lable.textContent = "  התור של:"+" "+n2
  else
    lable.textContent = "  התור של:"+" "+n1
    count=0
    s=parseInt (sessionStorage.getItem("w1"))+parseInt(sessionStorage.getItem("w2"))
    if(s>=card.length/2)
            f_stop()
}
  // if(lable.textContent==" תור:"+n1)
  //   lable.textContent=" תור:"+n2
  //   else
  //   lable.textContent=" תור:"+n1
}

function f_stop(){

  debugger

  let audi=document.createElement("audio")
  audi.setAttribute("src","../audio/applause.mp3")
  myDiv.appendChild(audi)
  audi.play();

  
  //let l = document.getElementById("l")
  //l.textContent ="stopppppppppppp"
  let play1 = localStorage.getItem("play")
    let x1 = JSON.parse(play1)//המרה חוזרת למערך
  if(parseInt(sessionStorage.getItem("w1"))>parseInt(sessionStorage.getItem("w2")))
x1[x1.length-1]["win"]=n1;
else
x1[x1.length-1]["win"]=n2;//שינוי בjason
let g = JSON.stringify(x1)  //stringחשוב מאוד!!!!!!!!!!!!!!!!!! המרה לs 
    localStorage.setItem("play", g)//JSON-שמירת ה

     if(localStorage.getItem("Gaim")=="קל" && (w1> localStorage.getItem("c1") || w2> localStorage.getItem("c1")))
            { 
              localStorage.setItem("c1",Math.max(w1,w2))
              dd=d.getDate()+"."+d.getMonth()+"."+d.getFullYear()
              localStorage.setItem("t1",dd)
            if(w1>w2)
              localStorage.setItem("nc1",n1)
            else
              localStorage.setItem("nc1",n2)         
            }
        else if(localStorage.getItem("Gaim")=="בינוני" && (w1> localStorage.getItem("c2") || w2> localStorage.getItem("c2")))
        { 
          localStorage.setItem("c2",Math.max(w1,w2))
          dd=d.getDate()+"."+d.getMonth()+"."+d.getFullYear()
          localStorage.setItem("t2",dd)
        if(w1>w2)
          localStorage.setItem("nc2",n1)
        else
          localStorage.setItem("nc2",n2)         
        }
     else if(localStorage.getItem("Gaim")=="קשה" && (w1> localStorage.getItem("c3") || w2> localStorage.getItem("c3")))
        { 
          localStorage.setItem("c3",Math.max(w1,w2))
          dd=d.getDate()+"."+d.getMonth()+"."+d.getFullYear()
          localStorage.setItem("t3",dd)
        if(w1>w2)
          localStorage.setItem("nc3",n1)
        else
          localStorage.setItem("nc3",n2)         
        }
        
        myDiv.addEventListener("mouseleave",f_end)
    
}

for(let i=0;i<3;i++)
  {
    for(let j=0;j<2;j++)
      {
        let btn1 = document.createElement("input")
        btn1.setAttribute("type", "button")
        btn1.setAttribute("id",i + "_" + j)
        btn1.setAttribute("data_i", i)
        btn1.setAttribute("data_j", j)
        btn1.setAttribute("value","                ")
        btn1.setAttribute("disabled", "disabled")
        divTbl.appendChild(btn1)
        btn1.className = "btn1"
      }
      divTbl.appendChild(document.createElement("br"))
  }

  document.getElementById(0 + "_" + 0).setAttribute("value","מס' נקודות")
  document.getElementById(0 + "_" + 1).setAttribute("value","השחקן")
  document.getElementById(1 + "_" + 1).setAttribute("value",n1)
  document.getElementById(2 + "_" + 1).setAttribute("value",n2)
  document.getElementById(1 + "_" + 0).setAttribute("value",sessionStorage.getItem("w1"))
  document.getElementById(2 + "_" + 0).setAttribute("value",sessionStorage.getItem("w2"))

 

  // function f_stop()
  // {  
  //     if(localStorage.getItem("Gaim")=="קל" && (w1> localStorage.getItem("c1") || w2> localStorage.getItem("c1")))
  //      localStorage.setItem("c1",Math.max(w1,w2))
  //     if(localStorage.getItem("Gaim")=="בינוני" && (w1> localStorage.getItem("c2") || w2> localStorage.getItem("c2")))
  //      localStorage.setItem("c2",Math.max(w1,w2))
  //     if(localStorage.getItem("Gaim")=="קשה" && (w1> localStorage.getItem("c3") || w2> localStorage.getItem("c3")))
  //      localStorage.setItem("c3",Math.max(w1,w2))

  // }

  function f_end(){
    window.location="../html/stop.html"
  }