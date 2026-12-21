let boxes = document.querySelectorAll(".box");
let reset = document.getElementById("reset");
let newGamebtn = document.querySelector(".newbtn");
let msgcontainer = document.querySelector(".msgcontainer");
let msg = document.querySelector(".msg");

let turn0 = true;

const winpatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];
 
const resetGame = () => {
    turn0 = true;
    enableBoxes();
    msgcontainer.classList.add("hide");
}


boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("clicked");
    if (turn0) {
      box.textContent = "O";
      box.classList.add("o");
      turn0 = false;
    } else {
      box.textContent = "X";
      box.classList.add("x");
      turn0 = true;
    }

    box.disabled = true;
    checkWin();
  });
});

const disableBoxes = () => {
    for (let box of boxes){
        box.disabled = true;
    }
}


const enableBoxes = () => {
    for (let box of boxes){
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("o", "x");
    }
}


const showWinner = (winner) => {
  msgcontainer.classList.remove("hide");
  msg.textContent = `Winner is ${winner}`;
  disableBoxes();
}

const checkWin = () => {
 for (let pattern of winpatterns) {
    let pos1val = boxes[pattern[0]].textContent;
    let pos2val = boxes[pattern[1]].textContent;
    let pos3val = boxes[pattern[2]].textContent;

    if (pos1val != "" && pos2val != "" && pos3val != "") {
      if (pos1val == pos2val && pos2val == pos3val) {
       console.log("winner: " , pos1val);
       showWinner(pos1val);
    
      }
 };
}};

newGamebtn.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);
