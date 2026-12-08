const { spawn } = require('node:child_process');
const net = require('node:net');
const path = require('node:path');
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function freePort() {
  const s = net.createServer();
  await new Promise((resolve, reject) => {s.once('error', reject); s.listen(0, '127.0.0.1', resolve);});
  const port = s.address().port;
  await new Promise(resolve => s.close(resolve));
  return port;
}
(async () => {
  const port = await freePort();
  const origin = 'http://127.0.0.1:' + port;
  const app = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'start', '-H', '127.0.0.1', '-p', String(port)], {stdio:'inherit',windowsHide:true});
  try {
    let ready = false;
    for (let i=0; i<120; i++) {
      if (app.exitCode !== null || app.signalCode !== null) throw Error('Storefront server exited before readiness');
      try {const response = await fetch(origin + '/cart', {signal:AbortSignal.timeout(3000)}); await response.text(); if(response.ok){ready=true;break;}} catch {}
      await sleep(500);
    }
    if (!ready) throw Error('Local production /cart did not become ready');
    const check = spawn(process.execPath, [path.join(__dirname,'cart.browser.cjs')], {stdio:'inherit', windowsHide:true, env:{...process.env,VENDORISE_CART_URL:origin}});
    const exitCode = await new Promise((resolve,reject)=>{check.once('exit', resolve);check.once('error',reject);});
    if(exitCode !== 0) throw Error('Headless cart check failed');
  } finally {app.kill();}
})().catch(error=>{console.error(error);process.exitCode=1;});
