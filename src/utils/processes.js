const APP_CATALOG = [
  { name: 'Google Chrome', publisher: 'Google LLC', kind: 'app', baseMem: 420, procCount: 6 },
  { name: 'Visual Studio Code', publisher: 'Microsoft Corporation', kind: 'app', baseMem: 310, procCount: 3 },
  { name: 'Spotify', publisher: 'Spotify AB', kind: 'app', baseMem: 180, procCount: 2 },
  { name: 'Telegram Desktop', publisher: 'Telegram FZ-LLC', kind: 'app', baseMem: 95, procCount: 1 },
  { name: 'Discord', publisher: 'Discord Inc.', kind: 'app', baseMem: 210, procCount: 3 },
  { name: 'Explorer', publisher: 'Microsoft Corporation', kind: 'app', baseMem: 55, procCount: 1 },
  { name: 'Windows Terminal', publisher: 'Microsoft Corporation', kind: 'app', baseMem: 40, procCount: 1 },
];

const BACKGROUND_CATALOG = [
  { name: 'Windows Explorer', publisher: 'Microsoft Corporation', baseMem: 48 },
  { name: 'Antivirus xizmati', publisher: 'Microsoft Corporation', baseMem: 62 },
  { name: 'Audio xizmati (Windows Audio)', publisher: 'Microsoft Corporation', baseMem: 14 },
  { name: 'Print Spooler', publisher: 'Microsoft Corporation', baseMem: 8 },
  { name: 'NVIDIA Container', publisher: 'NVIDIA Corporation', baseMem: 76 },
  { name: 'Intel Graphics Command Center', publisher: 'Intel Corporation', baseMem: 34 },
  { name: 'OneDrive', publisher: 'Microsoft Corporation', baseMem: 90 },
  { name: 'Runtime Broker', publisher: 'Microsoft Corporation', baseMem: 22 },
  { name: 'Bluetooth xizmati', publisher: 'Microsoft Corporation', baseMem: 6 },
  { name: 'Windows yangilanish xizmati', publisher: 'Microsoft Corporation', baseMem: 45 },
  { name: 'Superfetch (SysMain)', publisher: 'Microsoft Corporation', baseMem: 28 },
  { name: 'Shell Infrastructure Host', publisher: 'Microsoft Corporation', baseMem: 18 },
  { name: 'Desktop Window Manager', publisher: 'Microsoft Corporation', baseMem: 120 },
  { name: 'Registry', publisher: 'Microsoft Corporation', baseMem: 5 },
  { name: 'Local Security Authority', publisher: 'Microsoft Corporation', baseMem: 12 },
];

const WINDOWS_PROCESSES = [
  { name: 'System', publisher: 'Microsoft Corporation', baseMem: 2 },
  { name: 'System idle process', publisher: '—', baseMem: 0 },
  { name: 'svchost.exe (12)', publisher: 'Microsoft Corporation', baseMem: 210 },
  { name: 'csrss.exe', publisher: 'Microsoft Corporation', baseMem: 4 },
  { name: 'wininit.exe', publisher: 'Microsoft Corporation', baseMem: 2 },
  { name: 'services.exe', publisher: 'Microsoft Corporation', baseMem: 9 },
  { name: 'lsass.exe', publisher: 'Microsoft Corporation', baseMem: 13 },
];

let idCounter = 1;
function nextId() {
  return idCounter++;
}

export function buildInitialProcesses() {
  const list = [];

  for (const app of APP_CATALOG) {
    list.push({
      id: nextId(),
      name: app.name,
      publisher: app.publisher,
      group: 'Ilovalar',
      cpu: Math.random() * 8,
      memMB: app.baseMem + Math.random() * 60,
      diskMBps: Math.random() * 2,
      netKbps: Math.random() * 50,
      gpuPercent: Math.random() * 6,
      pid: 1000 + nextId() * 4,
      subProcessCount: app.procCount,
    });
  }

  for (const bg of BACKGROUND_CATALOG) {
    list.push({
      id: nextId(),
      name: bg.name,
      publisher: bg.publisher,
      group: 'Fon jarayonlari',
      cpu: Math.random() * 3,
      memMB: bg.baseMem + Math.random() * 20,
      diskMBps: Math.random() * 0.5,
      netKbps: Math.random() * 10,
      gpuPercent: Math.random() * 1.5,
      pid: 1000 + nextId() * 4,
      subProcessCount: 1,
    });
  }

  for (const w of WINDOWS_PROCESSES) {
    list.push({
      id: nextId(),
      name: w.name,
      publisher: w.publisher,
      group: 'Windows jarayonlari',
      cpu: Math.random() * 2,
      memMB: w.baseMem + Math.random() * 8,
      diskMBps: Math.random() * 0.2,
      netKbps: 0,
      gpuPercent: 0,
      pid: 4 + nextId() * 4,
      subProcessCount: 1,
    });
  }

  return list;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export function stepProcesses(prev) {
  return prev.map((p) => ({
    ...p,
    cpu: clamp(p.cpu + (Math.random() - 0.5) * (p.group === 'Ilovalar' ? 6 : 1.5), 0, 100),
    memMB: clamp(p.memMB + (Math.random() - 0.5) * (p.group === 'Ilovalar' ? 15 : 4), 1, 4000),
    diskMBps: clamp(p.diskMBps + (Math.random() - 0.5) * 1, 0, 60),
    netKbps: clamp(p.netKbps + (Math.random() - 0.5) * 20, 0, 2000),
    gpuPercent: clamp(p.gpuPercent + (Math.random() - 0.5) * 2, 0, 100),
  }));
}
