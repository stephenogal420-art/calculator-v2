function appendValue(val) {
  document.getElementById("display").value += val;
}
function clearDisplay() {
  document.getElementById("display").value = "";
}
function deleteLast() {
  let d = document.getElementById("display");
  d.value = d.value.slice(0, -1);
}
function calculateResult() {
  let d = document.getElementById("display");
  try {
    let original = d.value;
    let fixed = original.replace(/%/g, "/100");
    let answer = eval(fixed);
    d.value = answer;
    let li = document.createElement("li");
    li.textContent = original + " = " + answer;
    document.getElementById("history").prepend(li);
  } catch {
    d.value = "Error";
  }
}
function clearHistory() {
  document.getElementById("history").innerHTML = "";
}