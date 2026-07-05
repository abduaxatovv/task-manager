import { useState } from 'react';
import HistoryChart from './HistoryChart.jsx';
import { CPU_INFO, GPU_INFO, RAM_INFO, DISK_INFO, NETWORK_INFO, formatUptime } from '../utils/metrics.js';

const RESOURCES = [
  { key: 'cpu', label: 'CPU', sub: (m) => `${m.cpu.total.toFixed(0)}%` },
  { key: 'memory', label: 'Xotira', sub: (m) => `${m.ram.usedGB.toFixed(1)}/${RAM_INFO.totalGB} GB` },
  { key: 'gpu', label: 'GPU 0', sub: (m) => `${m.gpu.util.toFixed(0)}%` },
  { key: 'disk', label: 'Disk 0 (C:)', sub: (m) => `${m.disk.activeTimePercent.toFixed(0)}%` },
  { key: 'network', label: 'Wi-Fi', sub: (m) => `${(m.network.receiveKbps / 1000).toFixed(1)} Mbps` },
];

function InfoRow({ label, value }) {
  return (
    <div className="info-row">
      <span className="info-label">{label}</span>
      <span className="info-value">{value}</span>
    </div>
  );
}

export default function PerformanceView({ metrics, history }) {
  const [selected, setSelected] = useState('cpu');

  return (
    <div className="performance-view">
      <aside className="perf-list">
        {RESOURCES.map((r) => (
          <button
            key={r.key}
            type="button"
            className={`perf-list-item${selected === r.key ? ' perf-list-item-active' : ''}`}
            onClick={() => setSelected(r.key)}
          >
            <span className="perf-list-mini-chart" aria-hidden="true">
              <HistoryChart
                history={history[r.key === 'gpu' ? 'gpu' : r.key === 'memory' ? 'ram' : r.key === 'network' ? 'network' : r.key]}
                max={r.key === 'memory' ? RAM_INFO.totalGB : r.key === 'network' ? 6000 : 100}
                height={40}
              />
            </span>
            <span className="perf-list-text">
              <span className="perf-list-label">{r.label}</span>
              <span className="perf-list-value">{r.sub(metrics)}</span>
            </span>
          </button>
        ))}
      </aside>

      <section className="perf-detail">
        {selected === 'cpu' && <CpuDetail metrics={metrics} history={history.cpu} />}
        {selected === 'memory' && <MemoryDetail metrics={metrics} history={history.ram} />}
        {selected === 'gpu' && <GpuDetail metrics={metrics} history={history.gpu} />}
        {selected === 'disk' && <DiskDetail metrics={metrics} history={history.disk} />}
        {selected === 'network' && <NetworkDetail metrics={metrics} history={history.network} />}
      </section>
    </div>
  );
}

function CpuDetail({ metrics, history }) {
  return (
    <div className="detail-panel">
      <h2 className="detail-title">CPU — {CPU_INFO.name}</h2>
      <div className="detail-chart-block">
        <HistoryChart history={history} max={100} height={180} />
        <div className="chart-axis-label">100%</div>
      </div>

      <div className="core-grid">
        {metrics.cpu.perCore.map((val, i) => (
          <div key={i} className="core-cell" title={`Yadro ${i}: ${val.toFixed(0)}%`}>
            <div className="core-fill" style={{ height: `${val}%`, opacity: 0.15 + val / 130 }} />
          </div>
        ))}
      </div>

      <div className="info-grid">
        <InfoRow label="Ishlatilish" value={`${metrics.cpu.total.toFixed(0)}%`} />
        <InfoRow label="Tezlik" value={`${metrics.cpu.speedGHz.toFixed(2)} GHz`} />
        <InfoRow label="Jarayonlar" value={metrics.cpu.processes} />
        <InfoRow label="Oqimlar (threads)" value={metrics.cpu.threads.toLocaleString('uz-UZ')} />
        <InfoRow label="Deskriptorlar (handles)" value={metrics.cpu.handles.toLocaleString('uz-UZ')} />
        <InfoRow label="Ishga tushganidan beri" value={formatUptime(metrics.cpu.uptimeSeconds)} />
        <InfoRow label="Bazaviy tezlik" value={`${CPU_INFO.baseSpeedGHz.toFixed(1)} GHz`} />
        <InfoRow label="Yadrolar" value={CPU_INFO.cores} />
        <InfoRow label="Mantiqiy protsessorlar" value={CPU_INFO.logicalProcessors} />
        <InfoRow label="Virtualizatsiya" value={CPU_INFO.virtualization} />
        <InfoRow label="L1 keshi" value={CPU_INFO.l1Cache} />
        <InfoRow label="L2 keshi" value={CPU_INFO.l2Cache} />
        <InfoRow label="L3 keshi" value={CPU_INFO.l3Cache} />
        <InfoRow label="Harorat" value={`${metrics.cpu.temp.toFixed(0)}°C`} />
      </div>
    </div>
  );
}

function MemoryDetail({ metrics, history }) {
  return (
    <div className="detail-panel">
      <h2 className="detail-title">Xotira — {RAM_INFO.totalGB} GB {RAM_INFO.type}</h2>
      <div className="detail-chart-block">
        <HistoryChart history={history} max={RAM_INFO.totalGB} height={180} />
        <div className="chart-axis-label">{RAM_INFO.totalGB} GB</div>
      </div>

      <div className="mem-composition">
        <div className="mem-bar">
          <div
            className="mem-bar-used"
            style={{ width: `${(metrics.ram.usedGB / RAM_INFO.totalGB) * 100}%` }}
          />
          <div
            className="mem-bar-cached"
            style={{ width: `${(metrics.ram.cached / RAM_INFO.totalGB) * 100}%` }}
          />
        </div>
        <div className="mem-legend">
          <span><i className="legend-swatch legend-used" /> Ishlatilgan</span>
          <span><i className="legend-swatch legend-cached" /> Keshlangan</span>
          <span><i className="legend-swatch legend-free" /> Bo'sh</span>
        </div>
      </div>

      <div className="info-grid">
        <InfoRow label="Ishlatilgan" value={`${metrics.ram.usedGB.toFixed(1)} GB`} />
        <InfoRow label="Mavjud" value={`${metrics.ram.available.toFixed(1)} GB`} />
        <InfoRow label="Jami" value={`${RAM_INFO.totalGB} GB`} />
        <InfoRow label="Band qilingan (committed)" value={`${metrics.ram.committedGB.toFixed(1)}/${metrics.ram.committedMaxGB} GB`} />
        <InfoRow label="Keshlangan" value={`${metrics.ram.cached.toFixed(1)} GB`} />
        <InfoRow label="Sahifalangan pul (paged pool)" value={`${metrics.ram.pagedPoolGB.toFixed(2)} GB`} />
        <InfoRow label="Sahifalanmagan pul" value={`${metrics.ram.nonPagedPoolGB.toFixed(2)} GB`} />
        <InfoRow label="Slotlar band" value={`${RAM_INFO.slotsUsed}/${RAM_INFO.slotsTotal}`} />
        <InfoRow label="Tezlik" value={`${RAM_INFO.speedMHz} MHz`} />
        <InfoRow label="Forma-faktor" value={RAM_INFO.formFactor} />
      </div>
    </div>
  );
}

function GpuDetail({ metrics, history }) {
  return (
    <div className="detail-panel">
      <h2 className="detail-title">GPU 0 — {GPU_INFO.name}</h2>
      <div className="detail-chart-block">
        <HistoryChart history={history} max={100} height={180} />
        <div className="chart-axis-label">100%</div>
      </div>

      <div className="info-grid">
        <InfoRow label="Ishlatilish" value={`${metrics.gpu.util.toFixed(0)}%`} />
        <InfoRow label="Video kodlash" value={`${metrics.gpu.videoEncode.toFixed(0)}%`} />
        <InfoRow label="Video dekodlash" value={`${metrics.gpu.videoDecode.toFixed(0)}%`} />
        <InfoRow label="Nusxalash (copy)" value={`${metrics.gpu.copyUtil.toFixed(0)}%`} />
        <InfoRow label="Maxsus xotira" value={`${metrics.gpu.memUsedGB.toFixed(1)}/${GPU_INFO.dedicatedMemoryGB} GB`} />
        <InfoRow label="Umumiy xotira" value={`${GPU_INFO.sharedMemoryGB} GB`} />
        <InfoRow label="Quvvat sarfi" value={`${metrics.gpu.power.toFixed(0)} W`} />
        <InfoRow label="Harorat" value={`${metrics.gpu.temp.toFixed(0)}°C`} />
        <InfoRow label="Drayver versiyasi" value={GPU_INFO.driverVersion} />
        <InfoRow label="Drayver sanasi" value={GPU_INFO.driverDate} />
        <InfoRow label="DirectX versiyasi" value={GPU_INFO.directXVersion} />
        <InfoRow label="Joylashuv" value={GPU_INFO.physicalLocation} />
      </div>
    </div>
  );
}

function DiskDetail({ metrics, history }) {
  return (
    <div className="detail-panel">
      <h2 className="detail-title">Disk 0 (C:) — {DISK_INFO.name}</h2>
      <div className="detail-chart-block">
        <HistoryChart history={history} max={100} height={180} />
        <div className="chart-axis-label">100%</div>
      </div>

      <div className="info-grid">
        <InfoRow label="Faol vaqt" value={`${metrics.disk.activeTimePercent.toFixed(0)}%`} />
        <InfoRow label="O'qish tezligi" value={`${metrics.disk.readMBps.toFixed(1)} MB/s`} />
        <InfoRow label="Yozish tezligi" value={`${metrics.disk.writeMBps.toFixed(1)} MB/s`} />
        <InfoRow label="O'rtacha javob vaqti" value={`${metrics.disk.avgResponseMs.toFixed(1)} ms`} />
        <InfoRow label="Turi" value={DISK_INFO.type} />
        <InfoRow label="Sig'imi" value={`${DISK_INFO.capacityGB} GB`} />
        <InfoRow label="Tizim diski" value={DISK_INFO.systemDisk ? 'Ha' : "Yo'q"} />
        <InfoRow label="Sahifalash fayli" value={`${DISK_INFO.pageFileGB} GB`} />
      </div>
    </div>
  );
}

function NetworkDetail({ metrics, history }) {
  return (
    <div className="detail-panel">
      <h2 className="detail-title">Wi-Fi — {NETWORK_INFO.adapterName}</h2>
      <div className="detail-chart-block">
        <HistoryChart history={history} max={6000} height={180} />
        <div className="chart-axis-label">6 Mbps</div>
      </div>

      <div className="info-grid">
        <InfoRow label="Yuborish" value={`${metrics.network.sendKbps.toFixed(0)} Kbps`} />
        <InfoRow label="Qabul qilish" value={`${(metrics.network.receiveKbps / 1000).toFixed(2)} Mbps`} />
        <InfoRow label="Ulanish turi" value={NETWORK_INFO.connectionType} />
        <InfoRow label="SSID" value={NETWORK_INFO.ssid} />
        <InfoRow label="IPv4 manzil" value={NETWORK_INFO.ipv4} />
        <InfoRow label="IPv6 manzil" value={NETWORK_INFO.ipv6} />
        <InfoRow label="Ulanish tezligi" value={`${NETWORK_INFO.linkSpeedMbps} Mbps`} />
        <InfoRow label="Signal kuchi" value={NETWORK_INFO.signalStrength} />
      </div>
    </div>
  );
}
