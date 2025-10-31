var express = require('express');
var router = express.Router();
var mysql = require('mysql');

var con = mysql.createConnection({
host: "database-1.cd8cm06komlb.eu-north-1.rds.amazonaws.com",
user: "aswathy80",
password: "aOfI2CO6Cdmg0H6NkDAI",
database: "db_careerapplication"
});

router.post('/', (req, res, next) => {
  // Extract all values from request body
  let typeid = req.body.typeid;
  let designation = req.body.designation;
  let name = req.body.name;
  let dob = req.body.dob;
  let gender = req.body.gender;
  let maritulstatus = req.body.maritulstatus;
  let email = req.body.email;
  let mobno = req.body.mobno;
  let religion = req.body.religion;
  let state = req.body.state;
  let country = req.body.country;
  let setqualified = req.body.ktet;
  let category = req.body.category;
  let qualification = req.body.qualification;
  let Schoolname = req.body.Schoolname;
  let Schoolplace = req.body.Schoolplace;
  let Board = req.body.Board;
  let plustwo = req.body.plustwo;
  let Institutionname = req.body.Institutionname;
  let Institutionplace = req.body.Institutionplace;
  let university = req.body.university;
  let ug = req.body.ug;
  let Collegename = req.body.Collegename;
  let Collegeplace = req.body.Collegeplace;
  let university1 = req.body.university1;
  let pg = req.body.pg;
  let Collegename2 = req.body.Collegename2;
  let Collegeplace2 = req.body.Collegeplace2;
  let university2 = req.body.university2;
  let additionalquali = req.body.phd;
  let qualiclg = req.body.Institutename;
  let qualiclgplace = req.body.Instituteplace;
  let qualiuniversity = req.body.University3;
  let exp = req.body.exp;
  let expy = req.body.expy;
  let totalexp = req.body.totalexp;
  let lastworked = req.body.lastworked;
  let fromdate = req.body.fromdate;
  let todate = req.body.todate;
  let reason = req.body.reason;
  let resume = req.body.productimage;
  let image = req.body.productimage1;
  let currentdate=new Date()

let strquery1="SELECT ifnull(COUNT(*),0)+2001 as 'applicationnumber' from tbl_personaldetails ";
    con.query(strquery1,(err,result)=>{
      Object.keys(result).forEach(function(key){
            var row1 = result[key];
            applicationnumber = row1.applicationnumber;
            console.log(applicationnumber);



  let query = `INSERT INTO tbl_personaldetails (
    typeid, designationid,applicationnumber, fullname, dob, gender, maritualstatus,
    email, mobno, religion, state, country, setqualified, category,
    school, schoolname, schoolplace, board, plustwo, pschoolname,
    pschoolplace, board2, ug, ugcollege, ugcollegeplace, uguniversity,
    pg, pgcollege, pgclgplace, pguniversity, additionalquali,
    qualiclg, qualiclgplace, qualiuniversity, experiance,
    tatalexpyears, totalexpmonth, lastwork, fromdate, todate,
    reasonbreak, resume, image,currentdate
  ) VALUES (
    ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
    ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?,?
  )`;

  
  // Execute the query with values
  con.query(query, [
    typeid, designation,applicationnumber, name, dob, gender, maritulstatus,
    email, mobno, religion, state, country, setqualified, category,
    qualification, Schoolname, Schoolplace, Board, plustwo,
    Institutionname, Institutionplace, university,
    ug, Collegename, Collegeplace, university1,
    pg, Collegename2, Collegeplace2, university2,
    additionalquali, qualiclg, qualiclgplace, qualiuniversity,
    exp, expy, totalexp, lastworked, fromdate, todate,
    reason, resume, image,currentdate
  ], (err, result) => {
    if (err) {
      console.error("Error inserting data:", err);
      return res.status(500).send({ message: "Database error", error: err.sqlMessage });
    }
    res.send({ message: "Success", insertId: result.insertId });
  });
});
    });
  })

module.exports = router;
