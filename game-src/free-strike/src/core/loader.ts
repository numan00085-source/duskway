// Real loading pipeline: the percentage is (weighted tasks finished) / (total weight). Nothing is faked.
export interface Task { label: string; group: 'assets' | 'server' | 'battlefield'; weight: number; run: () => Promise<void | string> | void | string }
export interface LoadState { pct: number; label: string; group: string; statuses: Record<string, string>; }
export async function runTasks(tasks: Task[], on: (s: LoadState) => void): Promise<void> {
  const total = tasks.reduce((a, t) => a + t.weight, 0); let done = 0; const statuses: Record<string, string> = {};
  for (const t of tasks) {
    on({ pct: Math.round(done / total * 100), label: t.label, group: t.group, statuses });
    await new Promise(r => requestAnimationFrame(() => r(null)));
    try { const r = await t.run(); statuses[t.group] = r === 'offline' ? 'offline' : (statuses[t.group] === 'offline' ? 'offline' : 'ok'); } catch (e) { console.error('load task failed', t.label, e); statuses[t.group] = 'error'; }
    done += t.weight;
  }
  on({ pct: 100, label: 'Ready', group: 'battlefield', statuses });
}
