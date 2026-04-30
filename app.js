const form = document.querySelector(".form");

const textInput = document.querySelector(".form input[type='text']");
const amountInput = document.querySelector(".form input[type='number']");

const list = document.querySelector("#list");

const balance = document.querySelector("#balance");
const income = document.querySelector("#income");
const expense = document.querySelector("#expense");

function saveTransactions() {
  const allLi = list.querySelectorAll("li");
  const transactions = [];

  allLi.forEach((li) => {
    const text = li.childNodes[0].textContent.trim();
    const amount = +li.querySelector("span").innerText;

    transactions.push[{ text, amount }];
    localStorage.setItem("trasactions", JSON.stringify(transactions));
  });
}

function loadTransaction() {
  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];
  transactions.forEach((item) => {
    const li = document.createElement(li);
    li.innerHTML = `${item.text} <span> ${amount > 0 ? "+" : ""}${item.amount} </span> <button class="delete-btn">x</button>`;

    if (amount > 0) {
      li.classList.add("plus");
    } else {
      li.classList.add("minus");
    }
    // append into the ul ....
    list.appendChild(li);
  });
  updation();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = textInput.value.trim();
  const amount = +amountInput.value;

  if (text === "" || amount === "") return;

  const li = document.createElement("li");
  // it means if the amount is greater then zero it should apply plus before the amount bcz (Positive numbers don’t show + automatically)
  // for nagitive number we don't need the - bcz it is already show...
  li.innerHTML = `${text} <span> ${amount > 0 ? "+" : ""}${amount} </span> <button class="delete-btn">x</button>`;

  if (amount > 0) {
    li.classList.add("plus");
  } else {
    li.classList.add("minus");
  }
  // append into the ul ....
  list.appendChild(li);

  // clear the inputs..
  textInput.value = "";
  amountInput.value = "";
  loadTransaction();
  updation();
});

function updation() {
  const allLi = list.querySelectorAll("li");

  let totalIncome = 0;
  let totalExpense = 0;

  allLi.forEach((li) => {
    const amount = +li.querySelector("span").innerText;

    if (amount > 0) {
      totalIncome += amount;
    } else {
      totalExpense += amount;
    }
  });
  income.innerText = totalIncome;
  expense.innerText = Math.abs(totalExpense);
  balance.innerText = totalIncome + totalExpense;
  loadTransaction();
}

list.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    e.target.closest("li").remove();
    updation();
    loadTransaction();
  }
});
