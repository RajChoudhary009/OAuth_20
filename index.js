require('dotenv').config(); // sabse upar hona chahiye
const express = require('express');
const session = require('express-session');
const passport = require('./googleAuth/googleAuth');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

app.get('/', (req, res) => {
  res.send(req.user
    ? 'Login successfull!'
    : '<a href="/auth/google">Login with Google</a>');
});

app.get('/login', (req, res) => {
  res.send('Login fail!. <a href="/auth/google">Dobara try karo</a>');
});

app.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] }));

app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => res.redirect('/hello'));

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));