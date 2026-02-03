function createGrid(size) {
    let numberSq = size * size;
    let sqSize = 720 / size;

    const grid = document.querySelector(".grid-container");

    for(let i = 0; i < numberSq; i++){
        const square = document.createElement('div');
        square.style.width = sqSize + "px";
        square.style.height = sqSize + "px";
        square.classList.add("square");

        grid.appendChild(square);
    }
}

function clearGrid(){
    const grid = document.querySelector('.grid-container');

    while(grid.firstChild){
        grid.removeChild(grid.firstChild);
    }

}

createGrid(16);

 const squares = document.querySelectorAll('.square');

squares.forEach((square) => {
square.addEventListener("mouseover", () => {
    square.classList.add("hover");
    } );
});

const reset = document.querySelector("#reset");

reset.addEventListener('click', () => {
        let size = prompt("Choose a size for the grid from 1 to 100: ");

        while(size < 1 || size > 100) {
            size = prompt("Invalid size, try again: ");
        }


clearGrid();
createGrid(size);

squares.forEach((square) => {
square.addEventListener("mouseover", () => {
    square.classList.add("hover");
    });
});

});