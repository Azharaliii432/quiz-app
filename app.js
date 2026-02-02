var question = document.getElementById("question");
var optA = document.getElementById("a")
var optB = document.getElementById("b")
var optC = document.getElementById("c")
var optD = document.getElementById("d")
var btn2 = document.getElementsByClassName("option-btn")
var submit = document.getElementById("submit")
var restart = document.getElementById("restart")

var scoreEl = document.getElementById("score");
var score = 0
var correct = ""
console.log(correct == optA.id)
function q1(){
    question.innerHTML = "Who is PM of Pakistan?"
    optA.innerHTML ="Shehbaz Sharif"
    optB.innerHTML= "Asif ALi Zardari"
    optC.innerHTML = "Imran Khan"
    optD.innerHTML = "Maryam Nawaz"
    correct = optA.id;
    submit.setAttribute("onclick", "q2()")
    restart.style.display = "none"

}
function q2(){
    question.innerHTML = "Who is Captain of PCT in T20I?"
    optA.innerHTML ="Shan Masood"
    optB.innerHTML= "Sarfaraz Ahmed"
    optC.innerHTML = "Babar Azam"
    optD.innerHTML = "Agha Salman"
    correct = optD.id;
    submit.setAttribute("onclick", "q3()")

}
function q3(){
    question.innerHTML = "Who is CM Sindh?"
    optA.innerHTML ="Maryam Nawaz"
    optB.innerHTML= "Faryal Talpur"
    optC.innerHTML = "Murad Ali Shah"
    optD.innerHTML = "Bilawal Bhutto"
    correct = optC.id;
    submit.setAttribute("onclick", "q4()")
}
function q4(){
    question.innerHTML = "Who is CM Punjab?"
    optA.innerHTML ="Maryam Nawaz"
    optB.innerHTML= "Faryal Talpur"
    optC.innerHTML = "Murad Ali Shah"
    optD.innerHTML = "Bilawal Bhutto"
    correct = optA.id;
    submit.setAttribute("onclick", "q5()")

}
function q5(){
    question.innerHTML = "Who is VC of Sindh University?"
    optA.innerHTML ="Khalil Khumbhati"
    optB.innerHTML= "Siddique Kalhoro"
    optC.innerHTML = "Chacho"
    optD.innerHTML = "Arfana Mallah"
    correct = optC.id;
    restart.style.display = "inline"
}
function selectedOption(id){

    if(correct==id){
        // btn.classList.add("correct")
        console.log("Correct Answer")
        score++
        scoreEl.innerText = score
        console.log(score)
    }
    else{
        // btn.classList.add("wrong")
        console.log("Incorrect")
        console.log(score)
    }
    
    return id
}

function restartFunc(){
    q1()
}
q1()

