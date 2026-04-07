function getComputerChoice() {
    let random_num=Math.random();
    if (random_num<1/3) {
        return "rock";
        
    } else if (random_num<2/3) {
        return "paper";
    }else{
        return "scissors";
    }
}

function getHumanChoice() {
    let H_Choice=prompt("enter you game rock,paper or scissors:");
return H_Choice;
}
let humanScore=0;
let computerScore=0;
function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice===computerChoice) {
        console.log("is a lie both choose the same!!")
        
    } else if ((humanChoice==="rock" && computerChoice==="scissors")||(humanChoice==="paper" && computerChoice==="rock")||(humanChoice==="scissors" && computerChoice==="paper")) {
        console.log('you win! your choise beates the computers choice.')
        humanScore++;
    }else{
        console.log("you loose! your choise looses to the computers choice.")
        computerScore++;
    }
    
}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
function playgame(){
    let play=playRound();
    for (let i = 0; i <= 5; i++) {
       console.log(play);
        
    }
}
console.log("computer: "+ computerSelection)
console.log("human: "+ humanSelection)