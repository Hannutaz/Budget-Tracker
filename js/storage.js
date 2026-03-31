export function saveTransactions(transactions){
    localStorage.setItem("transactions", JSON.stringify(transactions))
}