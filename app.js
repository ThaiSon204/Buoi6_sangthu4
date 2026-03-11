var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
let mongoose = require('mongoose');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ==========================================
// KHAI BÁO CÁC ROUTE API
// ==========================================
app.use('/api/v1/users', require('./routes/users'));
app.use('/api/v1/products', require('./routes/products'));
app.use('/api/v1/categories', require('./routes/categories'));
app.use('/api/v1/roles', require('./routes/roles')); // Đã thêm route cho Role ở đây

// ==========================================
// KẾT NỐI MONGODB
// ==========================================
mongoose.connect('mongodb://localhost:27017/NNPTUD-S4');
mongoose.connection.on('connected', function () {
  console.log("connected");
});
mongoose.connection.on('disconnected', function () {
  console.log("disconnected"); // Đã sửa lại log cho chuẩn
});

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// ==========================================
// XỬ LÝ LỖI (Đã chuyển sang trả về JSON)
// ==========================================
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  // Thay vì res.render('error'), giờ sẽ trả về JSON để dễ đọc lỗi trên Thunder Client
  res.json({
      error: err.status === 404 ? "Không tìm thấy đường dẫn API (Sai URL)" : "Lỗi Server",
      message: err.message
  });
});

module.exports = app;