const fs = require("fs");

const text = fs.readFileSync("sample-data/statement.csv", "utf8");

const lines = text.trim().split(/\r?\n/);
const rows = lines.slice(1);

const transactions = rows.map((row) => {
  const [date, details, amount, balance] = row.split(",");
  return { date, details, amount: Number(amount), balance: Number(balance) };
});

let moneyIn = 0;
let moneyOut = 0;

for (const t of transactions) {
  if (t.amount > 0) {
    moneyIn += t.amount;
  } else {
    moneyOut += Math.abs(t.amount);
  }
}

console.log("Money in:", moneyIn);
console.log("Money out:", moneyOut);

function categorize(details) {
  const d = details.toLowerCase();

  if (d.includes("funds received")) return "Income";
  if (d.includes("airtime")) return "Airtime";
  if (d.includes("withdrawal")) return "Cash Withdrawal";
  if (d.includes("send money")) return "Sent to People";
  if (d.includes("pay bill")) return "Bills";
  if (d.includes("buy goods")) return "Shopping";
  return "Other";
}

for (const t of transactions) {
  const spending = {};

for (const t of transactions) {
  if (t.amount < 0) {
    const category = categorize(t.details);
    spending[category] = (spending[category] || 0) + Math.abs(t.amount);
  }
}

console.log(spending);
}