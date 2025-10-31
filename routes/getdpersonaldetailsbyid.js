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
    let typeid = req.body.typeid; 
    let query = `SELECT * FROM tbl_personaldetails p inner join tbl_typle t on t.typeid=p.typeid where p.typeid ='${typeid}'`; 
    console.log(query); 
    con.query(query, (err, rows) => { 
    if (err) 
    throw err;
    res.send(rows); 
    }); 
    }); 
/* GET users listing. */ 
 
module.exports=router;