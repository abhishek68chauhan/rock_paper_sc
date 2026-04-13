let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const playAnimation = (msgText, msgColor) => {
    msg.innerText = `${msgText}`;
    msg.style.backgroundColor = `${msgColor}`;
    msg.style.animation = "none"; // Reset animation
    msg.offsetHeight;
    msg.style.animation = "bounce 0.6s ease";
    msg.style.transtion = "transform 0.3s ease";
}
const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = () => {
    playAnimation("Game was Draw. Play again.", "#081b31");
};

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        playAnimation(`You win! Your ${userChoice} beats ${compChoice}`, "green");
    }
    else {
        compScore++;
        compScorePara.innerText = compScore;
        playAnimation(`You lose. ${compChoice} beats your ${userChoice}`, "red");
    }
};

const playGame = (userChoice) => {

    const compChoice = genCompChoice();
    // console.log("Comp choie: ", compChoice);
    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = false;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {

            userWin = compChoice === "scissors" ? false : true;
        } else {

            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});