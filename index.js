const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const categorySelect = document.getElementById("category");
const addBtn = document.getElementById("add-btn");
const expensesUl = document.getElementById("expenses");
const totalSpan = document.getElementById("total");

let expenses = [];

addBtn.addEventListener("click", addExpense);

function addExpense() {
  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categorySelect.value;

  if (!name || isNaN(amount) || amount <= 0) {
    alert("Please enter valid expense details");
    return;
  }

  const expense = {
    id: Date.now(),
    name,
    amount,
    category
  };

  expenses.push(expense);
  renderExpenses();

  // Reset form
  nameInput.value = "";
  amountInput.value = "";
}

function renderExpenses() {
  expensesUl.innerHTML = "";
  let total = 0;

  expenses.forEach(expense => {
    total += expense.amount;
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${expense.name}</strong> - KSh ${expense.amount} <span>[${expense.category}]</span>
      </div>
      <button class="delete-btn" onclick="deleteExpense(${expense.id})">
        <img src="assets/delete.png" alt="delete">
      </button>
    `;
    expensesUl.appendChild(li);
  });

  totalSpan.textContent = total.toFixed(2);
}

function deleteExpense(id) {
  expenses = expenses.filter(expense => expense.id !== id);
  renderExpenses();
}
