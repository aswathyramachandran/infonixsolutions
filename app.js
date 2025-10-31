var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var reportdatewise=require('./routes/reportdatewise');
var typeview=require('./routes/typeview');
var getdpersonaldetailsbyid=require('./routes/getdpersonaldetailsbyid');
var designationview=require('./routes/designationview');
var Personaldata=require('./routes/Personaldata');
var upload=require('./routes/upload');
var login=require('./routes/login');
var getApplicationById=require('./routes/getApplicationById');

var app = express();
app.use(cors());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
global.__basedir = path.resolve(path.dirname(''));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/reportdatewise',reportdatewise);
app.use('/typeview',typeview);
app.use('/getdpersonaldetailsbyid',getdpersonaldetailsbyid);
app.use('/designationview',designationview);
app.use('/Personaldata',Personaldata);
app.use('/upload',upload);
app.use('/login',login);
app.use('/getApplicationById',getApplicationById);

module.exports = app;
