
var express = require('express');
var router = express.Router();
var mysql = require('mysql');

var con = mysql.createConnection({
  host: "database-1.cd8cm06komlb.eu-north-1.rds.amazonaws.com",
  user: "aswathy80",
  password: "aOfI2CO6Cdmg0H6NkDAI",
  database: "db_careerapplication"
});

router.post('/', function(req, res, next) {
let username= req.body.username;
let password= req.body.password;
let strquery=`SELECT * FROM tbl_login where username='${username}'and password='${password}'`;
//  console.log(strquery)
con.query(strquery,(err,result)=>{
    if(err) {console.log(err);}
    res.send(result)
    });
    });
    module.exports = router;