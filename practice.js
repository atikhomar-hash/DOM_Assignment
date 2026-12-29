
let mainTitle=document.getElementById("mainTitle")
mainTitle.innerText="welcome to javascript"

let messageBox=document.getElementById("messageBox")
messageBox.innerHTML="learning Basics Of Javascript"
messageBox.style.fontWeight="bold"
messageBox=document.getElementById("messageBox").style.background="pink"

let learnLink=document.getElementById("learnLink")
learnLink.setAttribute("class","highlight")
let outPutPragraph=document.getElementById("linkText")
console.log(learnLink.href)
outPutPragraph.innerText=learnLink.href


let skillList=document.getElementById("skillList")
console.log(skillList)
skillList=document.getElementById("skillList").style.background="green"


newLi=document.createElement("li")
console.log(newLi)
newLi.textContent="Python"
skillList.appendChild(newLi)


let noteBox=document.getElementById("noteBox")

newP=document.createElement("p")
newP.innerText="Registration is on going...."
noteBox.appendChild(newP)
document.body.style.backgroundColor="lightblue"
document.querySelector("header").style.backgroundColor="purple"
let box=document.getElementById("oldNote").innerHTML=("<strong>Registration doties</strong>")
let box2=document.getElementById("oldMessage").innerHTML=("<strong>Registration is closed</strong>")