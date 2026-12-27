'use strict';

const assert = require('assert');
const { parseFiles } = require('../run.js');

assert.deepStrictEqual(
  parseFiles('fixtures/path with spaces/safe.py\n'),
  ['fixtures/path with spaces/safe.py'],
);
assert.deepStrictEqual(
  parseFiles('fixtures/path with spaces/safe.py\r\n'),
  ['fixtures/path with spaces/safe.py'],
);
assert.deepStrictEqual(
  parseFiles('clean.py bad.py'),
  ['clean.py', 'bad.py'],
);
assert.deepStrictEqual(
  parseFiles('src\npackages/api\n'),
  ['src', 'packages/api'],
);

console.log('parseFiles tests passed');
