
var express = require('express');
var router = express.Router();
var con = require('../database/db');
 
router.post('/', (req, res, next) => { 
    let personalid=req.body.id
    
    let query = `SELECT * FROM tbl_personaldetails  where personalid='${personalid}' `; 
    console.log(query); 
    con.query(query, (err, rows) => { 
    if (err) 
    throw err;
    res.send(rows); 
    }); 
    }); 
/* GET users listing. */ 
 
module.exports=router;
