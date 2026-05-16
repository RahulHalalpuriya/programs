let gameNum = 25;
let userNum = prompt("guess a game number");
while(userNum != gameNum){
    userNum = prompt("wrong number, guess again");
}
console.log(" congrulation, you guessed the number!");
