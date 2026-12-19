const assert = require('node:assert/strict');
const { getData, PASSWORD } = require('./src/user');
const { p } = require('./src/price');

const u = getData('Alif', 'admin');
assert.equal(u.n, 'Alif');
assert.equal(u.p, PASSWORD);
assert.equal(p(2, 5000), 10000);
console.log('test lulus');
