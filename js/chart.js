const ctx = document.getElementById("donutChart").getContext("2d");

const chart = new Chart(ctx, {
    type: "doughnut",
    data: {
        labels: ["Essen", "Miete", "Transport", "Sonstiges"],
        datasets: [{
            data: [0, 0, 0, 0],
            backgroundColor: ["#7c3aed", "#a78bfa", "#4c1d95", "#ddd6fe"]
        }]
    }
});

export function showChart(transactions){
    let essen = 0;
    let miete = 0;
    let transport = 0;
    let sonstiges = 0;

    transactions.forEach(transaction => {
        if(transaction.categorie === "essen"){
            let essenNumber = parseInt(transaction.amount)
            essen += essenNumber
        }
        else if(transaction.categorie === "miete"){
            let mieteNumber = parseInt(transaction.amount)
            miete += mieteNumber
        }
        else if(transaction.categorie === "transport"){
            let transportNumber = parseInt(transaction.amount)
            transport += transportNumber
        }
        else if(transaction.categorie === "sonstiges"){
            let sonstigesNumber = parseInt(transaction.amount)
            sonstiges += sonstigesNumber
        }
    });

    chart.data.datasets[0].data = [essen, miete, transport, sonstiges]
    chart.update()
}