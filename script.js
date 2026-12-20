function playGame() {
    let humanScore = 0
    let computerScore = 0

    function getComputerChoice() {
        let randomNumber = Math.floor(Math.random() * 3) + 1;
        if (randomNumber === 1) {
            randomNumber = "rock";
            console.log("computer: " + randomNumber)
            return randomNumber;
        }
        else if (randomNumber === 2) {
            randomNumber = "paper";
            console.log("computer: " + randomNumber)
            return randomNumber;
        }
        else {
            randomNumber = "scissors";
            console.log("computer: " + randomNumber)
            return randomNumber;
        }
    }

    function getHumanChoice() {
        let userInput = prompt("rock, paper or scissors: ").trim().toLowerCase()
        console.log("human: " + userInput)
        return userInput
    }

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === "rock") {
            if (computerChoice === "rock") {
                console.log("draw")
            }
            else if (computerChoice === "paper") {
                computerScore++
                console.log("computer wins")
            }
            else {
                humanScore++
                console.log("human wins")
            }
        }
        else if (humanChoice === "paper") {
            if (computerChoice === "rock") {
                humanScore++
                console.log("human wins")
            }
            else if (computerChoice === "paper") {
                console.log("draw")
            } 
            else {
                computerScore++
                console.log("computer wins")
            }
        }
        else if (humanChoice === "scissors") {
            if (computerChoice === "rock") {
                computerScore++
                console.log("computer wins")
            }
            else if (computerChoice === "paper") {
                humanScore++
                console.log("human wins")
            }
            else {
                console.log("draw")
            }
        }
    }

    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice(); 

    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice(); 

    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice(); 

    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice(); 

    playRound(humanSelection, computerSelection);

    console.log(humanScore)
    console.log(computerScore)

    if (humanScore > computerScore) {
        console.log("human wins the game");
    }
    else if (computerScore > humanScore) {
        console.log("computer wins the game")
    }
    else {
        console.log("draw")
    }
}

playGame()