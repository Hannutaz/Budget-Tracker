import { saveTransactions } from "./storage.js";
import { showMoney } from "./transaction.js";
import { showChart } from "./chart.js";

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const categorie = document.getElementById("categorie");
const type = document.getElementById("type");
const addBtn = document.getElementById("addBtn");
const transactionsElement = document.getElementById("transactionsElement");
const analyseBtn = document.getElementById("analyse");
const auswertung = document.getElementById("auswertung");



addBtn.addEventListener("click", () => {
    if(description.value.trim() !== "" && amount.value.trim() !== ""){
        addTransaction();
    }
})

function addTransaction() {
    let newTransaction = {
        text: description.value,
        amount: amount.value,
        date: new Date().toLocaleDateString(),
        categorie: categorie.value,
        type: type.value
    }

    description.value = "";
    amount.value = "";

    transactions.push(newTransaction);
    saveTransactions(transactions);
    renderTransactions();
}

function renderTransactions() {
    transactionsElement.innerHTML = ""

    transactions.forEach(transaction => {
        let parentDiv = document.createElement("div");
        parentDiv.classList.add("transaction");

        let childsParentDiv = document.createElement("div");
        childsParentDiv.classList.add("category");

        let h2 = document.createElement("h2");
        h2.innerHTML = transaction.text;

        let childDiv = document.createElement("div");
        childDiv.classList.add("info");

        let date = document.createElement("p");
        date.innerHTML = transaction.date;

        let span = document.createElement("span");
        span.classList.add("span-info");
        let categorie = transaction.categorie
        categorie = categorie.charAt(0).toUpperCase() + categorie.slice(1);
        span.innerHTML = `${categorie}`

        let detailsDiv = document.createElement("div");
        detailsDiv.classList.add("details");

        let detailsSpan = document.createElement("span");
        if(transaction.type === "ausgabe"){
            detailsSpan.classList.add("negative")
            detailsSpan.innerHTML = `-${transaction.amount}€`
        }
        else if(transaction.type === "einnahme"){
            detailsSpan.classList.add("positive")
            detailsSpan.innerHTML = `+${transaction.amount}€`
        }

        let button = document.createElement("button");
        button.classList.add("btn-hinzufuegen")
        button.classList.add("btn")
        button.innerHTML = "X"
        button.addEventListener("click", () => {
            let index = transactions.indexOf(transaction);
            transactions.splice(index, 1);
            renderTransactions();
            saveTransactions(transactions);
        })

        
        childDiv.appendChild(date);
        childDiv.appendChild(span);
        detailsDiv.appendChild(detailsSpan);
        detailsDiv.appendChild(button);
        childsParentDiv.appendChild(h2);
        childsParentDiv.appendChild(childDiv);
        parentDiv.appendChild(childsParentDiv);
        parentDiv.appendChild(detailsDiv);
        transactionsElement.appendChild(parentDiv);
    })

    showMoney(transactions);
    saveTransactions(transactions);
    showChart(transactions);
}

analyseBtn.addEventListener("click", analyse)

async function analyse() {
    let ausgaben = transactions.filter(t => t.type === "ausgabe");


    const response = await fetch("http://localhost:3000/summarize", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ transactions: ausgaben }),
          });
          const data = await response.json();
          auswertung.innerHTML = data.analysation.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}


renderTransactions();