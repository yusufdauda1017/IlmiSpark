const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const net = require('node:net');
const path = require('node:path');
let child, base;
before(async () => {
  const listener = net.createServer();
  await new Promise((resolve, reject) => { listener.once('error', reject); listener.listen(0, '127.0.0.1', resolve); });
  const port = listener.address().port;
  await new Promise(resolve => listener.close(resolve));
  base = 'http://127.0.0.1:' + port;
  child = spawn(process.execPath, [path.join(__dirname, '..', 'server.cjs')], { env: { ...process.env, PORT: String(port) }, stdio: ['ignore', 'ignore', 'pipe'] });
  for (let i=0;i<50;i++) {
    if (child.exitCode !== null) throw new Error('Server exited unexpectedly');
    try { if ((await fetch(base)).ok) return; } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error('Local server did not start');
});
after(() => { if (child && child.exitCode === null) child.kill(); });
test('serves the application shell and required assets', async () => {
  for (const [url, type] of [['/', 'text/html'], ['/index.html', 'text/html'], ['/app.js', 'application/javascript'], ['/style.css', 'text/css'], ['/sw.js','application/javascript']]) {
    const res = await fetch(base + url);
    assert.equal(res.status, 200, url);
    assert.match(res.headers.get('content-type'), new RegExp(type));
    assert.ok((await res.text()).length > 0);
  }
});
test('HEAD returns no response body', async () => {
  const res = await fetch(base + '/', { method: 'HEAD' });
  assert.equal(res.status, 200); assert.equal(await res.text(), '');
});
test('rejects unlisted paths and unsupported methods', async () => {
  for (const url of ['/.env', '/README.md', '/package.json', '/missing']) assert.equal((await fetch(base + url)).status, 404);
  assert.equal((await fetch(base + '/', {method:'POST'})).status, 405);
});
