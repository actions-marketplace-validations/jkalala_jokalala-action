'use strict';
const fs = require('fs');
fs.mkdirSync('fixtures', { recursive: true });
fs.mkdirSync('fixtures/empty-dir', { recursive: true });
fs.mkdirSync('fixtures/path with spaces', { recursive: true });
fs.writeFileSync('fixtures/clean.py', 'print("hello")\n');
fs.writeFileSync('fixtures/path with spaces/safe.py', 'print("safe")\n');
fs.writeFileSync('fixtures/bad.py', [
  'def handler(request, cur):',
  '    q = request.args.get("q")',
  '    cur.execute("SELECT * FROM users WHERE name=" + q)',
  '',
].join('\n'));
