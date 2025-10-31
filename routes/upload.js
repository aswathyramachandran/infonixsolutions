var express = require('express');
var router = express.Router();
const util = require("util");
const multer = require("multer");
var mysql = require('mysql');
var con = mysql.createConnection({
host: "database-1.cd8cm06komlb.eu-north-1.rds.amazonaws.com",
user: "aswathy80",
password: "aOfI2CO6Cdmg0H6NkDAI",
database: "db_careerapplication"
});
let storage = multer.diskStorage({destination: (req, file, cb) => {cb(null, 
__basedir + "/public/images");},
filename: (req, file, cb) => { console.log(file.originalname);cb(null, 
file.originalname);},
});
let uploadFile = multer({storage: storage,}).single("file");
let uploadFileMiddleware = util.promisify(uploadFile);
module.exports = uploadFileMiddleware;