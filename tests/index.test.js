const test = require('node:test');
const assert = require('node:assert/strict');

const { greet } = require('../src/index');

test('returns a greeting for a valid name', () => {
    assert.equal(greet('Abdul'), 'Hello, Abdul!');
});

test('throws an error when the name is empty', () => {
    assert.throws(() => greet(''), {
        message: 'Name is required'
    });
});

test('throws an error when the name is not a string', () => {
    assert.throws(() => greet(null), {
        message: 'Name is required'
    });
});
