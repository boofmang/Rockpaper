document.getElementById("startbutton").addEventListener("click", (function() {
    // Game logic is now encapsulated in this IIFE
    function getComputerChoice() {
        const choices = ["rock", "paper", "scissors"];
        return choices[Math.floor(Math.random() * 3)];
    }

    let humanscore = 0;
    let botscore = 0;

    const runninghuman = document.getElementById("human");
    const runningbot = document.getElementById("robot");
    const chat = document.getElementById("chat");

    function updateScores() {
        runninghuman.textContent = `Your score: ${humanscore}`;
        runningbot.textContent = `Computer score: ${botscore}`;
    }

    function checkWinner() {
        if (humanscore === 5) {
            chat.textContent = "YOU WIN!";
            disableButtons();
            return true;
        } else if (botscore === 5) {
            chat.textContent = "Computer wins!";
            disableButtons();
            return true;
        }
        return false;
    }

    function disableButtons() {
        document.getElementById("rock").disabled = true;
        document.getElementById("paper").disabled = true;
        document.getElementById("scissors").disabled = true;
    }

    function enableButtons() {
        document.getElementById("rock").disabled = false;
        document.getElementById("paper").disabled = false;
        document.getElementById("scissors").disabled = false;
    }

    function playRound(humanchoice) {
        if (humanscore === 5 || botscore === 5) return;
        const botchoice = getComputerChoice();
        if (humanchoice === botchoice) {
            chat.textContent = `Both chose ${humanchoice}. It's a tie!`;
        } else if (
            (humanchoice === "rock" && botchoice === "scissors") ||
            (humanchoice === "scissors" && botchoice === "paper") ||
            (humanchoice === "paper" && botchoice === "rock")
        ) {
            chat.textContent = `You win this round! ${humanchoice} beats ${botchoice}.`;
            humanscore += 1;
        } else {
            chat.textContent = `Computer wins this round! ${botchoice} beats ${humanchoice}.`;
            botscore += 1;
        }
        updateScores();
        checkWinner();
    }

    function setupGame() {
        humanscore = 0;
        botscore = 0;
        updateScores();
        chat.textContent = "Choose!";
        enableButtons();
    }

    document.getElementById("rock").addEventListener("click", () => playRound("rock"));
    document.getElementById("paper").addEventListener("click", () => playRound("paper"));
    document.getElementById("scissors").addEventListener("click", () => playRound("scissors"));

    // Optionally, call setupGame() on load
    setupGame();
    // Return a no-op function for the event listener
    return function(){};
}));