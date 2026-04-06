function getComputerChoice() {
    if (random_num<1/3) {
        return "rock";
        
    } else if (random_num<2/3) {
        return "paper";
    }else{
        return "scissors";
    }
}