/* Reads one NOAA radar scan (NEXRAD Level 3, digital radial) and hands back its rays.
   Layout: NWS ICD 2620001. bz2.js is SheetJS bz2 (MIT). */
(() => {
const inWorker = typeof importScripts === 'function';
if (inWorker) { self.module = { exports: {} }; importScripts('bz2.js'); }
const bunzip = b => (inWorker ? self.module.exports : self.bz2).decompress(b);

function parse(buf) {
  const u8 = new Uint8Array(buf);
  let i = -1;
  // the product starts after a short text header; find "code ... -1 divider" with a sane radar position
  for (let k = 0; k < 120; k++) {
    const dv = new DataView(buf, k);
    if (dv.getInt16(18) === -1 && dv.getInt16(0) > 0 && dv.getInt16(0) < 300 && Math.abs(dv.getInt32(20)) < 90000) { i = k; break; }
  }
  if (i < 0) throw new Error('not a radar file');
  const dv = new DataView(buf, i), hw = n => dv.getInt16((n - 1) * 2), uh = n => dv.getUint16((n - 1) * 2);
  const lat = dv.getInt32(20) / 1000, lon = dv.getInt32(24) / 1000;
  const time = ((uh(21) - 1) * 86400 + dv.getUint32(42)) * 1000;
  const min = hw(31) / 10, inc = hw(32) / 10;
  let sym = u8.subarray(i + 120);
  if (sym[0] === 66 && sym[1] === 90) sym = bunzip(sym);
  const s = new DataView(sym.buffer, sym.byteOffset, sym.byteLength);
  if (s.getInt16(16) !== 16) throw new Error('unknown packet ' + s.getInt16(16));
  const gates = s.getInt16(20), rays = s.getInt16(28);
  const data = new Uint8Array(gates * rays), az = new Int16Array(3600).fill(-1);
  let p = 30;
  for (let r = 0; r < rays; r++) {
    const n = s.getUint16(p), a = s.getInt16(p + 2), d = s.getInt16(p + 4);
    data.set(sym.subarray(p + 6, p + 6 + Math.min(n, gates)), r * gates);
    for (let q = 0; q < Math.max(d, 1); q++) az[(a + q) % 3600] = r;
    p += 6 + n;
  }
  return { code: hw(1), lat, lon, time, min, inc, gates, rays, data, az };
}

const read = async url => { const r = await fetch(url); if (!r.ok) throw new Error('radar ' + r.status); return parse(await r.arrayBuffer()); };
if (inWorker) self.onmessage = async e => {
  const { id, url } = e.data;
  try { const f = await read(url); postMessage({ id, f }, [f.data.buffer, f.az.buffer]); } catch (x) { postMessage({ id, err: String(x && x.message || x) }); }
};
else self.SW_READ = read; // browsers without workers read the scan on the page itself
})();
