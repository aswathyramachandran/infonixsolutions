const mysql = require('mysql');
const express = require('express');


const db = mysql.createConnection({
  host: "database-1.cd8cm06komlb.eu-north-1.rds.amazonaws.com",
  user: "aswathy80",
  password: "aOfI2CO6Cdmg0H6NkDAI",
  database: "db_careerapplication"
});


// ✅ Connect to database on startup
db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL successfully!");
  }
});

module.exports = db;