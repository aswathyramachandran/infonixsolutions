
var express = require('express');
var router = express.Router();
var con = require('../database/db');
 
router.get('/', (req, res, next) => { 
    
    let query = `SELECT * FROM tbl_personaldetails `; 
    console.log(query); 
    con.query(query, (err, rows) => { 
    if (err) 
    throw err;
    res.send(rows); 
    }); 
    }); 
/* GET users listing. */ 
 
module.exports=router;
