const dateElement=document.querySelector("#currentDate");
const today=new Date();
dateElement.textContent=today.toLocaleDateString("en-IN",
    {
     day:"numeric",
     month:"long",
     year:"numeric",
     weekday:"long"
    

});
//SELECT THE ELEMENTS
const taskList = document.querySelector(".box4 ul");
const addTaskButton = document.querySelector(".section-heading button");

// ADD TASK FUNCTION
addTaskButton.addEventListener("click", function() {

    let taskName = prompt("Enter your task:");

    if (taskName === null || taskName.trim() === "") {
        return;
    }

    // CREATE NEW LIST ITEM
    const li = document.createElement("li");
    // CREATE CHECKBOX
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // CREATE TASK TEXT
    const span = document.createElement("span");
    span.textContent = taskName.trim();

    // CREATE DELETE BUTTON
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";

    // ADD ELEMENTS TO LIST ITEM
    li.append(checkbox, span, deleteButton);

    // ADD LIST ITEM TO UL
    taskList.appendChild(li);

    updateStatistics();
});


// DELETE TASK FUNCTION
taskList.addEventListener("click", function(event) {

    if (event.target.tagName === "BUTTON") {
        event.target.parentElement.remove();
        updateStatistics();
    }

});

taskList.addEventListener("change", function(event) {

    if (event.target.type === "checkbox") {
        updateStatistics();
    }

});

const totaltaskselement=document.querySelector(".box2-1 h2");
const completedtaskselement=document.querySelector(".box2-2 h2");
const progresspercentelement=document.querySelector(".box2-4 h2");
const circularpercentelement=document.querySelector(".percentage");
const circulargradelement=document.querySelector(".circle");

function updateStatistics(){
    const tasks=taskList.querySelectorAll("li");
    const totalTasks=tasks.length;
    const completedTasks=taskList.querySelectorAll(
        'input[type="checkbox"]:checked').length;
    let progressperc=0;
    if(totalTasks>0){
        progressperc=Math.round((completedTasks/totalTasks)*100);
    }  
    totaltaskselement.textContent=totalTasks;
    completedtaskselement.textContent=completedTasks;
    progresspercentelement.textContent=progressperc+"%";
    circularpercentelement.textContent=progressperc+"%";
    circulargradelement.style.background=`conic-gradient(#6046d5 ${progressperc}%,#e8e2fa ${progressperc}%)`;

}
updateStatistics();
const darkmodetoggle=document.querySelector("#toggle");
darkmodetoggle.addEventListener("change",function(){
document.body.classList.toggle("dark-mode");
}
);
updateStatistics();
// SELECT TIMER ELEMENTS
const timerDisplay=document.querySelector(".timer-display");
const startbutton=document.querySelector(".start-btn");
const pausebutton=document.querySelector(".pause-btn");
const resetbutton=document.querySelector(".reset-btn");
//TIMER VARIABLES
let timeLeft = 25*60;
let timerInterval = null;
// FUNCTION TO DISPLAY TIME
function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}


// START TIMER FUNCTION
function startTimer() {

    // Prevent multiple timers from running
    if (timerInterval !== null) {
        return;
    }

    timerInterval = setInterval(function() {

        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } 
        else {
            clearInterval(timerInterval);
            timerInterval = null;

            alert("Time is up! Take a break.");
        }

    }, 1000);
}


// PAUSE TIMER FUNCTION
function pauseTimer() {

    clearInterval(timerInterval);
    timerInterval = null;

}


// RESET TIMER FUNCTION
function resetTimer() {

    clearInterval(timerInterval);
    timerInterval = null;

    timeLeft = 25 * 60;

    updateTimerDisplay();

}


// ADD EVENT LISTENERS TO BUTTONS
startbutton.addEventListener("click", startTimer);

pausebutton.addEventListener("click", pauseTimer);

resetbutton.addEventListener("click", resetTimer);


// DISPLAY INITIAL TIME
updateTimerDisplay();
