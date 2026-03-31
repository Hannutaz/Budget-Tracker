# Budget Tracker

Ein persönlicher Budget Tracker mit KI-Auswertung, gebaut mit Vanilla JavaScript.

## Features

- **Transaktionen verwalten** — Einnahmen und Ausgaben hinzufügen und löschen
- **Kategorien** — Essen, Miete, Gehalt, Transport, Sonstiges
- **Kontostand** — Automatische Berechnung von Kontostand, Einnahmen und Ausgaben
- **Donut-Chart** — Visuelle Übersicht der Ausgaben nach Kategorie (Chart.js)
- **KI-Auswertung** — Spartipps basierend auf deinen Ausgaben (Groq AI)
- **Persistenz** — Alle Daten werden im localStorage gespeichert

## Tech Stack

- HTML, CSS, Vanilla JavaScript (ES Modules)
- [Chart.js](https://www.chartjs.org/) — Donut-Chart
- [Groq SDK](https://groq.com/) — KI-Auswertung
- [Express.js](https://expressjs.com/) — Backend für API-Anfragen

## Installation

### 1. Repository klonen

```bash
git clone https://github.com/dein-username/budget-tracker.git
cd budget-tracker
```

### 2. Server einrichten

```bash
cd server
npm install
```

### 3. API Key einrichten

Erstelle eine `.env` Datei im `server` Ordner:

```
GROQ_API_KEY=dein-groq-api-key
```

Einen kostenlosen API Key bekommst du auf [console.groq.com](https://console.groq.com).

### 4. Server starten

```bash
node server.js
```

### 5. App öffnen

Öffne `index.html` mit einem lokalen Server (z.B. Live Server in VS Code).

## Projektstruktur

```
budget-tracker/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js           — Hauptlogik
│   ├── storage.js       — localStorage
│   ├── transaction.js   — Kontostand berechnen
│   └── chart.js         — Donut-Chart
└── server/
    ├── server.js        — Express Backend
    ├── .env             — API Key (nicht in Git!)
    └── package.json
```

## Hinweise

- Die KI-Auswertung funktioniert nur wenn der Server läuft (`node server.js`)
- Der API Key darf nicht auf GitHub hochgeladen werden (`.gitignore` beachten)
