const descInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const addBtn = document.getElementById("add");
const list = document.getElementById("transactions");
const incomeText = document.getElementById("income");
const expenseText = document.getElementById("expense");
const balanceText = document.getElementById("balance");
const filterSelect = document.getElementById("filter");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let chart;

function save() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function calculate() {
  let income = 0;
  let expense = 0;

  transactions.forEach(t => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  incomeText.textContent = income;
  expenseText.textContent = expense;
  balanceText.textContent = income - expense;

  updateChart(income, expense);
}

function render() {
  list.innerHTML = "";
  const filter = filterSelect.value;

  transactions.forEach((t, i) => {
    if (filter !== "all" && t.type !== filter) return;

    const li = document.createElement("li");
    li.className = t.type;
    li.innerHTML = `
      <span>${t.description} - ₹${t.amount}</span>
      <button>x</button>
    `;

    li.querySelector("button").addEventListener("click", () => {
      transactions.splice(i, 1);
      save();
      render();
      calculate();
    });

    list.appendChild(li);
  });
}

addBtn.addEventListener("click", () => {
  const desc = descInput.value.trim();
  const amt = Number(amountInput.value);
  const type = typeInput.value;

  if (!desc || amt <= 0 || !type) return;

  transactions.push({ description: desc, amount: amt, type });
  save();
  render();
  calculate();

  descInput.value = "";
  amountInput.value = "";
  typeInput.value = "";
});

filterSelect.addEventListener("change", render);

function updateChart(income, expense) {
  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("chart"), {
    type: "pie",
    data: {
      labels: ["Income", "Expense"],
      datasets: [{
        data: [income, expense],
        backgroundColor: ["#22c55e", "#ef4444"]
      }]
    }
  });
}

render();
calculate();
