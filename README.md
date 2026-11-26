# M-Pesa Analyzer

Reads a CSV statement and shows where the money went.

## Features
- Totals money in and money out
- Groups spending into categories such as Bills, Shopping and Airtime
- Shows spending per category in a bar chart
- Reads the file in the browser without uploading it

## Privacy
This repository uses **made-up sample data only**. Never commit a real statement.

## How to run
1. Open `index.html` in a browser (internet is needed to load Chart.js)
2. Click **Choose File** and select `sample-data/statement.csv`

To see the results in the terminal instead (requires Node.js):

```
node analyze.js
```

## CSV format
`date,details,amount,balance`

Positive amounts are money in; negative amounts are money out.

## Current limitations
- Commas inside the details field are not supported
- Category rules match the wording in the sample data

## Planned
- PDF statement support
- User accounts
- Deployment