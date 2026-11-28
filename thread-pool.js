const fs = require('fs');
const crypto = require('crypto');

crypto.pbkdf2('password', 'salt', 500000, 64, 'sha512', (err, derivedKey) => {
  console.log("1-crypto.pbkdf2() is done");
});

crypto.pbkdf2('password', 'salt', 500000, 64, 'sha512', (err, derivedKey) => {
  console.log("2-crypto.pbkdf2() is done");
});

crypto.pbkdf2('password', 'salt', 500000, 64, 'sha512', (err, derivedKey) => {
  console.log("3-crypto.pbkdf2() is done");
});

crypto.pbkdf2('password', 'salt', 500000, 64, 'sha512', (err, derivedKey) => {
  console.log("4-crypto.pbkdf2() is done");
});

crypto.pbkdf2('password', 'salt', 500000, 64, 'sha512', (err, derivedKey) => {
  console.log("5-crypto.pbkdf2() is done");
});

