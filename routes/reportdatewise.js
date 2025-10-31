const express = require('express');
const router = express.Router();
const mysql = require('mysql');

// ✅ Connection pool
const pool = mysql.createPool({
  host: "database-1.cd8cm06komlb.eu-north-1.rds.amazonaws.com",
  user: "aswathy80",
  password: "aOfI2CO6Cdmg0H6NkDAI",
  database: "db_careerapplication",
  connectionLimit: 10,
});

// ✅ POST route
router.post('/', (req, res) => {
  console.log(req.body);

  const startdate = req.body.startdate;
  const enddate = req.body.enddate;
  const designationid = req.body.typeid;

  console.log("Start:", startdate, "End:", enddate, "Designation:", designationid);

  // Validation
  if (!startdate || !enddate || !designationid) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  // ✅ Correct SQL query
  const query = `
    SELECT 
      p.personalid,
      p.fullname,
      p.email,
      p.mobno,
      d.designationid,
      d.designationname,
      p.fromdate,
      p.todate,
      p.currentdate,
      p.Resume,
      p.image
    FROM 
      tbl_personaldetails AS p
    INNER JOIN 
      tbl_designation AS d 
      ON p.designationid = d.designationid  
    WHERE 
      (p.currentdate BETWEEN ? AND ?)
      AND d.designationid = ?
    ORDER BY 
      p.currentdate DESC;
  `;

  // ✅ Parameterized query to avoid SQL injection
  pool.query(query, [startdate, enddate, designationid], (err, result) => {
    if (err) {
      console.error("Database error:", err.sql);
      return res.status(500).json({ message: "Database error", error: err });
    }

    res.json(result);
  });
});

module.exports = router;
