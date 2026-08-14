let board = document.querySelector(".board");
let blockHeight = 30;
let blockWidth = 30;

let row = Math.floor(board.clientHeight / blockHeight);
let column = Math.floor(board.clientWidth / blockWidth);

for (var i = 0; i < row * column; i++) {

    let block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
}

   