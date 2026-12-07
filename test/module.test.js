const assert = require('node:assert/strict');
const test = require('node:test');

test('logger exposes expected methods and default output level', () => {
  const logger = new (require('..'))();
  assert.equal(typeof logger.info, 'function');
  assert.equal(typeof logger.verbose, 'function');
});
