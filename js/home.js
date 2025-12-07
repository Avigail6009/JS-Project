let titele,a,b,c,d,e,f,g,h,i//הגדרת המשתנים
let divH=document.getElementById("divH")//הדיב המרכזי
//הקוטרת
titele=document.createElement("h1")
titele.textContent="'Smyle card'  ברוכים הבאים למשחק הזיכרון"
divH.appendChild(titele)
divH.appendChild(document.createElement("br"))
//על המשחק
a=document.createElement("h3")
a.textContent=":על המשחק"
a.className="h3"
divH.appendChild(a)

//מתחת על המשחק
b=document.createElement("text")
b.textContent="משחק זיכרון תחרותי, מלהיב, מעניין, עם הרבה מצב רוח ומפתח את כושר הזיכרון"
divH.appendChild(b)


//מטרת המשחק
c=document.createElement("h3")
c.textContent=" :מטרת המשחק"
c.className="h3"
divH.appendChild(c)
//מתחת מטרת המשחק
d=document.createElement("text")
d.textContent="להפוך זוגות שווים ולאסוף כמה שיותר קלפים"
divH.appendChild(d)
//איך משחקים
e=document.createElement("h3")
e.textContent="?איך משחקים"
e.className="h3"
divH.appendChild(e)
//מתחת איך משחקים
f=document.createElement("text")
f.textContent="כל שחקן הופך בתורו כרטיס ואחר כך כרטיס נוסף. גם השחקן השני רשאי לראות את הכרטיסים ההפוכים. אם התמונות ב2 הכרטיסים שוות השחקן זכה בעוד נקודה והכרטיסים נשארים פתוחים. אם התמונות לא שוות הכרטיסים נהפכים"
divH.appendChild(f)
//המנצח
g=document.createElement("h3")
g.textContent=":המנצח "
g.className="h3"
divH.appendChild(g)

//מתחת המנצח
h=document.createElement("text")
h.textContent="השחקן שזיהה הכי הרבה זוגות "
divH.appendChild(h)



//כפתור להרשמה
divH.appendChild(document.createElement("br"))
enter=document.createElement("input")
enter.setAttribute("type","button")
enter.setAttribute("value","להרשמה")
enter.className="enter"
enter.addEventListener("click",f_toregister)
divH.appendChild(enter)

function f_toregister()
{
    window.location="../html/register.html"
}