
var express = require('express');
var router = express.Router();
var mysql = require('mysql');

var con = mysql.createConnection({
host: "database-1.cd8cm06komlb.eu-north-1.rds.amazonaws.com",
user: "aswathy80",
password: "aOfI2CO6Cdmg0H6NkDAI",
database: "db_careerapplication"
});
 
router.get('/', (req, res, next) => { 
    
    let query = `SELECT * FROM tbl_designation `; 
    console.log(query); 
    con.query(query, (err, rows) => { 
    if (err) 
    throw err;
    res.send(rows); 
    }); 
    }); 
/* GET users listing. */ 
 
module.exports=router;
