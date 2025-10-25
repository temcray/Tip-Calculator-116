const historyBox = document.getElementById("history");
const showHistoryBtn = document.getElementById("show-history");
let historyVisible = false;
let historyList = [];

//Calculations
document.getElementById("calculate").addEventListener("click", function () {
const bill = parseFloat(document.getElementById("bill").value);
const tipPercent = parseFloat(document.getElementById("tip").value);


  if (isNaN(bill) || isNaN(tipPercent)) {
    alert("Please enter valid numbers for bill and tip!");
    return;

  }

  const tipAmount = (bill * tipPercent) / 100;
  const total = bill + tipAmount;

  document.getElementById("tip-amount").textContent = `$${tipAmount.toFixed(2)}`;
  document.getElementById("total").textContent = `$${total.toFixed(2)}`;

  // History
  const entry = document.createElement("p");
  entry.textContent = `Bill: $${bill.toFixed(2)}, Tip: ${tipPercent}% -> Total: $${total.toFixed(2)}`;
  historyList.push(entry);
  updateHistory();

});

// Clear 
  document.getElementById("clear").addEventListener("click", function () {
  document.getElementById("bill").value = "";
  document.getElementById("tip").value = "";
  document.getElementById("tip-amount").textContent = "$0.00";
  document.getElementById("total").textContent = "$0.00";
  historyList = [];
  updateHistory();
  historyBox.style.display = "none";
  historyVisible = false;
});

  // Refresh the history
  function updateHistory() {
  historyBox.innerHTML = "";
  historyList.slice().reverse().forEach(item => {
  const p = document.createElement("p");
  p.textContent = item;
  historyBox.appendChild(p);
  });
    
}