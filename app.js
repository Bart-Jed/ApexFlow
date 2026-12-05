const express = require('express');
const path = require('path');
require('dotenv').config();
require('./app_api/models/db');
const mongoose = require('mongoose');
const User = mongoose.model('User');
const indexRouter = require('./app_server/routes/index');
const apiRoutes = require('./app_api/routes/index');
const loginRouter = require('./app_server/routes/login/login');
const registerRouter = require('./app_server/routes/register/register');
const cors = require('cors');
const app = express();
const passport = require('passport');
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const fs = require('fs');
const https = require('https');
const http = require('http');

app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'pug');
app.set('trust proxy', 1);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/angular', express.static(path.join(__dirname, 'app_public/dist/app_public/browser')));
app.use('/stylesheets', express.static(path.join(__dirname, 'stylesheets')));
app.use('/stylesheets', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/css')));
app.use('/javascripts', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/js')));
app.use('/images', express.static(path.join(__dirname, 'images')));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI
  }),
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 1000 * 60 * 60 * 24
  }
}));

app.use(passport.initialize());
app.use(passport.session());

passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
  res.locals.user = req.user;
  next();
});

app.use('/', indexRouter);
app.use('/api', cors({ origin: 'http://localhost:4200' }));
app.use('/api', apiRoutes);
app.use('/', loginRouter);
app.use('/', registerRouter);

app.use((req, res, next) => {
  const err = new Error('Not Found');
  err.status = 404;
  next(err);
});

app.use((err, req, res, next) => {
  const status = err.status || 500;

  if (status >= 500) {
    console.error(err);
  }

  const message = status < 500 ? err.message : 'Something went wrong';

  if (req.originalUrl.startsWith('/api')) {
    return res.status(status).json({ status, message });
  }

  res.status(status).render('error', {
    title: 'Error',
    status,
    message
  });
});

const port = process.env.PORT || 3000;
const httpsPort = process.env.HTTPS_PORT || 8443;
const keyPath = path.join(__dirname, 'sslcert', 'key.pem');
const certPath = path.join(__dirname, 'sslcert', 'cert.pem');

http.createServer(app).listen(port, () =>
  console.log(`ApexFlow (HTTP) server running on http://localhost:${port}`));

if(fs.existsSync(keyPath) && fs.existsSync(certPath)) {
  const credentials = {
    key: fs.readFileSync(keyPath, 'utf8'),
    cert: fs.readFileSync(certPath, 'utf8')
  };

  https.createServer(credentials, app).listen(httpsPort, () =>
    console.log(`ApexFlow (HTTPS) server running on https://localhost:${httpsPort}`));
}