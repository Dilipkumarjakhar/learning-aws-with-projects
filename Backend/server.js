const express = require("express");
const app = express();
app.get("/health", (req, res) => res.json({ status: "ok", time: new Date().toISOString() }));
app.get("/invoices", (req, res) => res.json([{ id: 1, status: "Draft" }, { id: 2, status: "Paid" }]));
app.listen(process.env.PORT || 3000, () => console.log("API running"));