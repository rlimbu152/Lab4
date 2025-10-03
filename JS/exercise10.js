function squareFunction() {
  return function (numberInput) {
    return numberInput * numberInput;
  };
}

let square = squareFunction();

function enter() {
  let number = document.getElementById("numberInput").value;
  let result = square(number);
  document.getElementById(
    "output"
  ).textContent = `Square of ${number} is ${result}`;
}