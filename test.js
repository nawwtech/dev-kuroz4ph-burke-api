const test=require('node:test'); const assert=require('node:assert/strict'); const app=require('./app');
let server,base;
test.before(async()=>{server=app.listen(0);await new Promise(r=>server.once('listening',r));base=`http://127.0.0.1:${server.address().port}`;});
test.after(()=>server?.close());
async function get(path){const r=await fetch(base+path);return {status:r.status,data:await r.json()};}
test('API index exposes v3 endpoints',async()=>{const r=await get('/api');assert.equal(r.data.version,'3.0.0');assert.ok(r.data.endpoints.weather);});
test('phone parser normalizes +62 and masks number',async()=>{const r=await get('/api/parsephone?phone=%2B6281234567890');assert.equal(r.status,200);assert.equal(r.data.operator.name,'Telkomsel');assert.ok(!r.data.phone.masked.includes('123456'));});
test('phone parser rejects malformed number',async()=>{const r=await get('/api/parsephone?phone=123');assert.equal(r.status,400);});
test('trackphone does not fabricate coordinates',async()=>{const r=await get('/api/trackphone?phone=082123456789');assert.equal(r.status,200);assert.equal(r.data.result.tracking.available,false);assert.equal(r.data.result.coordinates,undefined);});
test('NIK parser validates impossible dates',async()=>{const r=await get('/api/parsenik?nik=3174019913990001');assert.equal(r.status,200);assert.equal(r.data.result.validation.date_valid,false);assert.equal(r.data.result.nik.masked,'317401••••••••••');});
test('weather requires city',async()=>{const r=await get('/api/weather');assert.equal(r.status,400);});
test('currency rejects invalid amount',async()=>{const r=await get('/api/currency?from=USD&to=IDR&amount=-1');assert.equal(r.status,400);});
test('anime requires query',async()=>{const r=await get('/api/anime');assert.equal(r.status,400);});
test('github validates username',async()=>{const r=await get('/api/github?user=bad%20user');assert.equal(r.status,400);});
test('text tools transforms text',async()=>{const r=await get('/api/text?action=reverse&text=hello');assert.equal(r.data.result,'olleh');});
