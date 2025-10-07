const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();


function loadUser() {
  const filePath = path.join(__dirname, '..', 'user.json');
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}


router.get('/profile', (req, res, next) => {
  try {
    const user = loadUser();
    res.json(user);
  } catch (err) {
    next(err);
  }
});


router.post('/login', (req, res, next) => {
  try {
    const { username, password } = req.body || {};
    const user = loadUser();

    if (username !== user.username) {
      return res.json({ status: false, message: "User Name is invalid" });
    }
    if (password !== user.password) {
      return res.json({ status: false, message: "Password is invalid" });
    }
    return res.json({ status: true, message: "User Is valid" });
  } catch (err) {
    next(err);
  }
});


router.get('/logout/:username', (req, res) => {
  const { username } = req.params;
  res.type('html').send(`<b>${username} successfully logged out.</b>`);
});

module.exports = router;
