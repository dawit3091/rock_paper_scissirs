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
function playGame() {
    // Reset scores for a new game
    humanScore = 0;
    computerScore = 0;

    // Loop 5 times
    for (let i = 0; i < 5; i++) {
        console.log(`--- Round ${i + 1} ---`);
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        
        playRound(humanSelection, computerSelection);
        
        console.log(`Score: Human ${humanScore} - Computer ${computerScore}`);
    }

    // Declare final winner
    if (humanScore > computerScore) {
        console.log("Congratulations! You won the game!");
    } else if (humanScore < computerScore) {
        console.log("Game over! The computer won.");
    } else {
        console.log("The game ended in a draw!");
    }
}