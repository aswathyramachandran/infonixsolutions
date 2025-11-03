var express = require('express');
var router = express.Router();
var con = require('../database/db');



// ✅ Single route
router.post("/", (req, res) => {
  const { startdate, enddate, typeid, gender, category } = req.body;

  let query = `
    SELECT 
      p.personalid,
      p.fullname,
      p.email,
      p.mobno,
      p.gender,
      p.category,
      d.designationname,
      p.currentdate,
      p.Resume
    FROM tbl_personaldetails p
    INNER JOIN tbl_designation d ON p.designationid = d.designationid
    WHERE 1=1
  `;

  const params = [];

  if (startdate && enddate) {
    query += ` AND p.currentdate BETWEEN ? AND ?`;
    params.push(startdate, enddate);
  }

  if (typeid) {
    query += ` AND d.designationid = ?`;
    params.push(typeid);
  }

  if (gender) {
    query += ` AND p.gender = ?`;
    params.push(gender);
  }

  if (category) {
    query += ` AND p.category = ?`;
    params.push(category);
  }

  query += ` ORDER BY p.currentdate DESC`;

  console.log("🟢 Executing Query:", query);
  console.log("🟢 Params:", params);

  con.query(query, params, (err, results) => {
    if (err) {
      console.error("❌ Database Error:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }

    console.log("✅ Data fetched:", results.length);
    res.json(results);
  });
});

module.exports = router;
