const express = require('express');
const mongoose = require('mongoose');
const passport = require('passport');
const User = mongoose.model('User');

const loginPage = function(req,res) {
  res.render('login', {
    title: 'Login',
    error: req.query.error ? 'Invalid email or password' : null
  });
};

const doLogin = passport.authenticate('local', {
  successRedirect: '/',
  failureRedirect: '/login?error=1'
});

const registerPage = function(req,res) {
  res.render('register', {
    title: 'Register'
  });
}

const doRegister = async function(req, res, next) {
  const { name, email, password, confirmPassword } = req.body;

  const renderError = (message) =>
    res.status(400).render('register', {
      title: 'Reguister',
      error: message, name, email
    });

  if(!name || !email || !password) {
    return renderError('All fields are required.');
  }

  if(password !== confirmPassword) {
    return renderError('Passwords do not match.');
  }

  if(password.length < 8) {
    return renderError('Password must be at least 8 characters long');
  }

  try {
    const user = await User.register(new User({ name, email }), password);
    req.login(user, (err) => {
      if(err) return next(err);
      res.redirect('/');
    });
  }

  catch (err) {
    if(err.name === 'UserExistsError') {
      return renderError('An account with that email already exists.');
    }

    next(err);

  }

};

const doLogout = function(req, res, next) {
  req.logout((err) => {
    if(err) return next(err);
    req.session.destroy(() => {
      res.clearCookie('connect.sid');
      res.redirect('/login')
    });
  });
};

module.exports = {
  loginPage,
  doLogin,
  registerPage,
  doRegister,
  doLogout
};
