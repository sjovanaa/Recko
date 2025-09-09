var words = ["PRUGA","SENKA","KAMEN","MESTO","USPON","JESEN","OBLAK","STENA","GUSKA","ZRACI"];
var statistic={
    first:0,
    second:0,
    third:0,
    fourth:0,
    fifth:0,
    sixth:0,
    missed:0
}

var totalGames=0
var SECRET_WORD
var currentRow = 0;
var currentCol = 0;
const MAX_ATTEMPTS=6
const WORD_LENGTH=5
const tableRows = document.querySelectorAll(".table-words tr");
const keyboardButtons = document.querySelectorAll(".keyboard .key");
const enterKey = document.getElementById("enter");
const backspaceKey = document.getElementById("backspace");


function saveInStorage(){
    localStorage.setItem("gameStatistic", JSON.stringify(statistic));
    localStorage.setItem("rounds",JSON.stringify(totalGames))
}

function loadFromStorage(){
    let savedStatistic = localStorage.getItem("gameStatistic");
    let savedRounds = localStorage.getItem("rounds");
    if (savedStatistic) {
      statistic = JSON.parse(savedStatistic); 
    } 
    if (savedRounds) {
      totalGames = JSON.parse(savedRounds); 
    } 
}

function chooseRandomSecretWord(){
    let index = Math.floor(Math.random() * words.length);
    return words[index];
}

function updateStatistics(row){
    if(row===-1){
        statistic.missed+=1
    }
    else if(row===0){
        statistic.first+=1
    }
    else if(row===1){
        statistic.second+=1
    }
    else if(row===2){
        statistic.third+=1
    }
    else if(row===3){
        statistic.fourth+=1
    }
    else if(row===4){
        statistic.fifth+=1
    }
    else if(row===5){
        statistic.sixth+=1
    }
    saveInStorage()
    updateStatisticsBars()
}

function resetStatistics(){
    statistic.missed=0
    statistic.first=0
    statistic.second=0
    statistic.third=0
    statistic.fourth=0
    statistic.fifth=0
    statistic.sixth=0
    totalGames=0
    saveInStorage()
    updateStatisticsBars()
}


function updateRounds(){
    totalGames++
    saveInStorage()
}

function updateStatisticsBars(){
   
  const total = totalGames || 1;  

  document.getElementById("statFirst").style.width = (statistic.first/total*100)+"%";
  document.getElementById("statFirst").textContent = statistic.first;

  document.getElementById("statSecond").style.width = (statistic.second/total*100)+"%";
  document.getElementById("statSecond").textContent = statistic.second;

  document.getElementById("statThird").style.width = (statistic.third/total*100)+"%";
  document.getElementById("statThird").textContent = statistic.third;

  document.getElementById("statFourth").style.width = (statistic.fourth/total*100)+"%";
  document.getElementById("statFourth").textContent = statistic.fourth;

  document.getElementById("statFifth").style.width = (statistic.fifth/total*100)+"%";
  document.getElementById("statFifth").textContent = statistic.fifth;

  document.getElementById("statSixth").style.width = (statistic.sixth/total*100)+"%";
  document.getElementById("statSixth").textContent = statistic.sixth;

  document.getElementById("statMissed").style.width = (statistic.missed/total*100)+"%";
  document.getElementById("statMissed").textContent = statistic.missed;
}

function insertLetter(letter) {
  if (currentCol < WORD_LENGTH && currentRow < MAX_ATTEMPTS) {
    const cell = tableRows[currentRow].children[currentCol];
    cell.textContent = letter;
    currentCol++;

  }
}

function deleteLetter() {
  if (currentCol > 0 && currentRow < MAX_ATTEMPTS) {
    currentCol--;
    const cell = tableRows[currentRow].children[currentCol];
    cell.textContent = "";
  }
}

function colorButton(letter, color) {
    keyboardButtons.forEach(button => {
        if (button.textContent.toUpperCase() === letter) {
            button.classList.remove("bg-success","bg-warning","bg-secondary","text-white");
            button.classList.add(color, "text-white");
        }
    });
}

  function checkWord() {
  if (currentCol !== WORD_LENGTH) return;


    const guess = Array.from(tableRows[currentRow].children)
                       .map(td => td.textContent)
                       .join("");
    
    const alertBox = document.getElementById("invalidWordAlert");
    if(!words.includes(guess)){
        showInvalidWordAlert();
        return;
    }else hideInvalidWordAlert();

    for (let i = 0; i < WORD_LENGTH; i++) {
        const cell = tableRows[currentRow].children[i];
        const letter = guess[i];

        if (letter === SECRET_WORD[i]) {
            cell.classList.add("bg-success");
            cell.style.color = "white";
            colorButton(letter,"bg-success")
        }
        else if(SECRET_WORD.split("").includes(letter)){
            cell.classList.add("bg-warning");
            cell.style.color = "white";
            colorButton(letter,"bg-warning")

        }
        else {
            cell.classList.add("bg-secondary");
            cell.style.color = "white";
            colorButton(letter,"bg-secondary")
        }}
    

    

    if (guess === SECRET_WORD) {
        document.getElementById("secretWordDisplay").textContent = SECRET_WORD;
        var winModal = new bootstrap.Modal(document.getElementById('winModal'));
        winModal.show();
        updateRounds()
        updateStatistics(currentRow)
        
    }
    

    currentRow++;
    currentCol = 0;


    if (currentRow >= MAX_ATTEMPTS) {
        document.getElementById("secretWordDisplay1").textContent = SECRET_WORD;
        updateRounds()
        updateStatistics(-1)
        var loseModal = new bootstrap.Modal(document.getElementById('loseModal'));
        loseModal.show();
        
        
    }
  }


  function restart(){
    currentRow = 0;
    currentCol = 0;
    SECRET_WORD = chooseRandomSecretWord();


    tableRows.forEach(row => {
        Array.from(row.children).forEach(cell => {
            cell.textContent = "";
            cell.className = "td-letter"; // ukloni boje
            cell.style.color = "";
        });
    });

    keyboardButtons.forEach(button => {
        button.classList.remove("bg-success","bg-warning","bg-secondary","text-white");
    });

  }

keyboardButtons.forEach(button => {
  button.addEventListener("click", () => {
    const letter = button.textContent;

    if (button.id === "enter") {
      checkWord();
    } else if (button.id === "backspace") {
      deleteLetter();
    } else {
      insertLetter(letter.toUpperCase());
    }
  });
});


function showInvalidWordAlert() {
    const alertBox = document.getElementById("invalidWordAlert");
    alertBox.classList.remove("d-none"); 
}

function hideInvalidWordAlert() {
    const alertBox = document.getElementById("invalidWordAlert");
    alertBox.classList.add("d-none"); 
}


document.querySelector("#invalidWordAlert .btn-close").addEventListener("click", () => {
    hideInvalidWordAlert();
});


window.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        checkWord();
        e.preventDefault();
    } else if (e.key === "Backspace") {
        deleteLetter();
        e.preventDefault();
    } else if (/^[a-zA-Z]$/.test(e.key)) {
        insertLetter(e.key.toUpperCase());
    }
});

document.getElementById("resetStatsBtn").addEventListener("click", () => {
    resetStatistics()
});


document.getElementById("restartBtn").addEventListener("click", () => {
    const modal = bootstrap.Modal.getInstance(document.getElementById("winModal"));
    modal.hide(); 
    restart() 
});


document.getElementById("restartBtn1").addEventListener("click", () => {
    const modal = bootstrap.Modal.getInstance(document.getElementById("loseModal"));
    modal.hide();
    restart()
});
window.onload = function(){

    loadFromStorage()
    updateStatisticsBars()
    SECRET_WORD=chooseRandomSecretWord()

}