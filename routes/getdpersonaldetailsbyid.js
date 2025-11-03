var express = require('express');
var router = express.Router();
var con = require('../database/db');
 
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