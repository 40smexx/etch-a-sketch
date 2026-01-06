const container = document.querySelector("#container");

function createGrid(size) {
  container.innerHTML = "";

  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");

    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    square.addEventListener("mouseenter", () => {
      square.style.backgroundColor = "black";
    });

    container.appendChild(square);
  }
}

createGrid(16);
const resetButton = document.querySelector("#reset");

resetButton.addEventListener("click", () => {
  let size = prompt("Enter grid size (max 100):");

  size = Number(size);

  if (size > 100 || size < 1 || isNaN(size)) {
    alert("Please enter a number between 1 and 100");
    return;
  }

  createGrid(size);
});
