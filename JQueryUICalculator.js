$(document).ready(function () {
  let result = 0;
  let prevEntry = 0;
  let operation = null;
  let currentEntry = "0";

  updateScreen(result);

  $(".button").on("click", function () {
    let buttonPressed = $(this).text().trim(); // safer than .html()
    console.log("Pressed:", buttonPressed);

    if (buttonPressed === "C") {
      result = 0;
      currentEntry = "0";
    } else if (buttonPressed === "CE") {
      currentEntry = "0";
    } else if (buttonPressed === "back") {
      currentEntry = currentEntry.slice(0, -1);
    } else if (buttonPressed === "+/-") {
      currentEntry = (parseFloat(currentEntry) * -1).toString();
    } else if (buttonPressed === ".") {
      if (!currentEntry.includes(".")) {
        currentEntry += ".";
      }
    } else if (isNumber(buttonPressed)) {
      currentEntry =
        currentEntry === "0" ? buttonPressed : currentEntry + buttonPressed;
    } else if (isOperator(buttonPressed)) {
      prevEntry = parseFloat(currentEntry);
      operation = buttonPressed;
      currentEntry = "";
    } else if (buttonPressed === "%") {
      currentEntry = (parseFloat(currentEntry) / 100).toString();
    } else if (buttonPressed === "sqrt") {
      currentEntry = Math.sqrt(parseFloat(currentEntry)).toString();
    } else if (buttonPressed === "1/x") {
      currentEntry = (1 / parseFloat(currentEntry)).toString();
    } else if (buttonPressed === "pi") {
      currentEntry = Math.PI.toString();
    } else if (buttonPressed === "=") {
      currentEntry = operate(prevEntry, currentEntry, operation).toString();
      operation = null;
    }

    updateScreen(currentEntry);
  });

  function updateScreen(displayValue) {
    $(".screen").html(displayValue.toString().substring(0, 10));
  }

  function isNumber(value) {
    return !isNaN(value);
  }

  function isOperator(value) {
    return value === "/" || value === "*" || value === "+" || value === "-";
  }

  function operate(a, b, operation) {
    a = parseFloat(a);
    b = parseFloat(b);
    if (operation === "+") return a + b;
    if (operation === "-") return a - b;
    if (operation === "*") return a * b;
    if (operation === "/") return a / b;
  }
});
