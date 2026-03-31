const balance = document.getElementById("balance");
const income = document.getElementById("income");
const outgoings = document.getElementById("outgoings");

let incomeNumber = 0;
let spendNumber = 0;
let balanceNumber;

export function showMoney(transactions){
    incomeNumber = 0;
    spendNumber = 0;

    transactions.forEach((transaction) => {
      if (transaction.type === "ausgabe") {
        let minusNumber = parseInt(transaction.amount);
        spendNumber -= minusNumber * -1;
      } else if (transaction.type === "einnahme") {
        let plusNumber = parseInt(transaction.amount);
        incomeNumber += plusNumber;
      }
    });

    balanceNumber = incomeNumber - spendNumber;

    income.innerHTML = `${incomeNumber}`
    outgoings.innerHTML = `${spendNumber}`
    balance.innerHTML = `${balanceNumber}`
}