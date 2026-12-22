/* Checks 3D support first, so devices without WebGL see a clear message instead of a black page. */
function webgl() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } }
function message(title: string, text: string) { const d = document.createElement('div'); d.className = 'layer result'; d.style.background = '#1c0f45'; d.innerHTML = `<div class="glass"><h2 style="font-size:22px;margin-bottom:10px">${title}</h2><p>${text}</p><p id="srv" role="status" style="margin-top:14px"></p></div>`; document.getElementById('ui')!.appendChild(d); return d.querySelector('#srv')!; }
if (webgl()) import('./app').catch(e => { console.error(e); message('MIVOXERA could not start', 'Please reload the page. If it keeps happening, update your browser.'); });
else {
  const s = message('3D graphics are switched off', 'MIVOXERA needs WebGL. Turn on hardware acceleration in your browser settings, or try another browser or device.'); s.textContent = 'Game server: checking';
  try { const w = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/api/mvx/'), t = setTimeout(() => { s.textContent = 'Game server: no answer'; w.close(); }, 9000); w.onopen = () => w.send(JSON.stringify({ t: 'ping' })); w.onmessage = () => { clearTimeout(t); s.textContent = 'Game server: online'; w.close(); }; w.onerror = () => { clearTimeout(t); s.textContent = 'Game server: cannot connect'; }; } catch { s.textContent = 'Game server: cannot connect'; }
}
