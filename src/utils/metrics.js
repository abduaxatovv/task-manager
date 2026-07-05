// Simulyatsiya: haqiqiy tizim ma'lumotlari o'rniga, ishonchli tebranadigan qiymatlar hosil qiladi.
// Har bir metrika "random walk" usulida o'zgaradi — sakrab ketmaydi, silliq harakatlanadi.

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function step(current, min, max, volatility) {
  const delta = (Math.random() - 0.5) * volatility;
  return clamp(current + delta, min, max);
}

export const CPU_INFO = {
  name: 'Intel Core i7-13700K',
  sockets: 1,
  cores: 16,
  logicalProcessors: 24,
  baseSpeedGHz: 3.4,
  maxSpeedGHz: 5.4,
  virtualization: 'Yoqilgan',
  l1Cache: '1.4 MB',
  l2Cache: '28.0 MB',
  l3Cache: '30.0 MB',
};

export const GPU_INFO = {
  name: 'NVIDIA GeForce RTX 4070',
  driverVersion: '32.0.15.6636',
  driverDate: '2026-05-14',
  dedicatedMemoryGB: 12,
  sharedMemoryGB: 16,
  directXVersion: '12 (FL 12.1)',
  physicalLocation: 'PCI shina 1, qurilma 0',
};

export const RAM_INFO = {
  totalGB: 32,
  slotsUsed: 2,
  slotsTotal: 4,
  speedMHz: 5600,
  formFactor: 'DIMM',
  type: 'DDR5',
};

export const DISK_INFO = {
  name: 'Samsung SSD 980 PRO 1TB',
  type: 'SSD (NVMe)',
  capacityGB: 1000,
  systemDisk: true,
  pageFileGB: 4.5,
};

export const NETWORK_INFO = {
  adapterName: 'Intel Wi-Fi 6E AX211',
  connectionType: 'Wi-Fi',
  ssid: 'HOME-5G-2C41',
  ipv4: '192.168.1.42',
  ipv6: 'fe80::2c4a:91ff:fe3b:8a12',
  linkSpeedMbps: 866,
  signalStrength: 'Juda yaxshi',
};

export function createMetricsState() {
  return {
    cpu: { total: 18, perCore: Array.from({ length: CPU_INFO.logicalProcessors }, () => 10 + Math.random() * 30), speedGHz: 3.6, temp: 52, processes: 187, threads: 2841, handles: 78234, uptimeSeconds: 5 * 3600 + 23 * 60 },
    gpu: { util: 8, copyUtil: 2, videoEncode: 0, videoDecode: 0, memUsedGB: 2.1, temp: 44, power: 35 },
    ram: { usedGB: 14.2, cached: 3.8, available: 32 - 14.2, committedGB: 18.9, committedMaxGB: 48, pagedPoolGB: 0.9, nonPagedPoolGB: 0.4 },
    disk: { activeTimePercent: 4, readMBps: 0.2, writeMBps: 1.1, avgResponseMs: 0.6 },
    network: { sendKbps: 12, receiveKbps: 340 },
  };
}

export function stepMetrics(prev) {
  const cpuTotal = step(prev.cpu.total, 3, 96, 14);
  const perCore = prev.cpu.perCore.map((c) => step(c, 1, 99, 22));

  return {
    cpu: {
      total: cpuTotal,
      perCore,
      speedGHz: clamp(CPU_INFO.baseSpeedGHz + (cpuTotal / 100) * (CPU_INFO.maxSpeedGHz - CPU_INFO.baseSpeedGHz) + (Math.random() - 0.5) * 0.15, CPU_INFO.baseSpeedGHz * 0.9, CPU_INFO.maxSpeedGHz),
      temp: clamp(prev.cpu.temp + (cpuTotal > 60 ? 0.6 : -0.4) + (Math.random() - 0.5) * 1.2, 38, 88),
      processes: clamp(Math.round(step(prev.cpu.processes, 160, 230, 3)), 150, 260),
      threads: clamp(Math.round(step(prev.cpu.threads, 2600, 3200, 20)), 2400, 3400),
      handles: clamp(Math.round(step(prev.cpu.handles, 70000, 90000, 400)), 60000, 95000),
      uptimeSeconds: prev.cpu.uptimeSeconds + 1,
    },
    gpu: {
      util: step(prev.gpu.util, 1, 99, 10),
      copyUtil: step(prev.gpu.copyUtil, 0, 20, 3),
      videoEncode: step(prev.gpu.videoEncode, 0, 15, 2),
      videoDecode: step(prev.gpu.videoDecode, 0, 15, 2),
      memUsedGB: clamp(step(prev.gpu.memUsedGB, 0.8, 11, 0.4), 0.5, GPU_INFO.dedicatedMemoryGB),
      temp: clamp(prev.gpu.temp + (prev.gpu.util > 50 ? 0.5 : -0.3) + (Math.random() - 0.5) * 1, 35, 82),
      power: clamp(step(prev.gpu.power, 20, 200, 8), 15, 220),
    },
    ram: (() => {
      const usedGB = clamp(step(prev.ram.usedGB, 8, 27, 0.5), 6, RAM_INFO.totalGB - 2);
      return {
        usedGB,
        cached: clamp(step(prev.ram.cached, 2, 6, 0.2), 1, 8),
        available: RAM_INFO.totalGB - usedGB,
        committedGB: clamp(step(prev.ram.committedGB, 12, 30, 0.5), 10, 40),
        committedMaxGB: 48,
        pagedPoolGB: clamp(step(prev.ram.pagedPoolGB, 0.5, 1.5, 0.05), 0.3, 2),
        nonPagedPoolGB: clamp(step(prev.ram.nonPagedPoolGB, 0.2, 0.8, 0.03), 0.1, 1),
      };
    })(),
    disk: {
      activeTimePercent: step(prev.disk.activeTimePercent, 0, 100, 15),
      readMBps: clamp(step(prev.disk.readMBps, 0, 40, 4), 0, 120),
      writeMBps: clamp(step(prev.disk.writeMBps, 0, 25, 3), 0, 100),
      avgResponseMs: clamp(step(prev.disk.avgResponseMs, 0.1, 8, 0.5), 0.05, 15),
    },
    network: {
      sendKbps: clamp(step(prev.network.sendKbps, 0, 800, 60), 0, 5000),
      receiveKbps: clamp(step(prev.network.receiveKbps, 0, 4000, 300), 0, 20000),
    },
  };
}

export function formatUptime(totalSeconds) {
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);
  const parts = [];
  if (days) parts.push(`${days}k`);
  parts.push(String(hours).padStart(2, '0'));
  parts.push(String(minutes).padStart(2, '0'));
  parts.push(String(seconds).padStart(2, '0'));
  return parts.join(':');
}
