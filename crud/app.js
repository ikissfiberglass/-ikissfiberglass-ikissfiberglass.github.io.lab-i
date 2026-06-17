var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var lessMiddleware = require('less-middleware');
var logger = require('morgan');

// Import routerów
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const albumsRouter = require('./routes/albums');

// Inicjalizacja aplikacji i bazy danych
var app = express();
const db = require('./db');

// Konfiguracja silnika widoków (EJS)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Standardowe middleware Expressa
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Serwowanie plików statycznych i Less
app.use(lessMiddleware(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'public')));

// Definicje głównych tras (każda podpięta tylko RAZ)
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/albums', albumsRouter);

// Łapanie błędu 404 i przekazywanie do handlera błędów
app.use(function(req, res, next) {
  next(createError(404));
});

// Handler błędów (Error handler)
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});

// Testowe połączenie z bazą danych przy starcie aplikacji
db.get('SELECT 1', (err, row) => {
  if (err) {
    console.error(' Błąd połączenia z bazą danych:', err.message);
  } else {
    console.log('Połączenie z bazą danych działa poprawnie.');
  }
});

if (require.main === module) {
  const port = process.env.PORT || 55644;
  app.listen(port, () => {
    console.log('Listening on ' + port);
  });
}

module.exports = app;
