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