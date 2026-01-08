const buttons = document.querySelectorAll(".choice");
const result = document.getElementById("result");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const playerChoice = button.dataset.choice;
    const computerChoice = getComputerChoice();
    const outcome = determineWinner(playerChoice, computerChoice);

    result.textContent = `Jij: ${playerChoice} | Computer: ${computerChoice} → ${outcome}`;
  });
});

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
}

function determineWinner(player, computer) {
  if (player === computer) return "Gelijkspel!";

  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "Je wint!";
  }

  return "Je verliest!";
}
