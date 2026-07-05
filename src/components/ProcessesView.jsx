import { useMemo, useState } from 'react';

const GROUP_ORDER = ['Ilovalar', 'Fon jarayonlari', 'Windows jarayonlari'];

function fmtMem(mb) {
  if (mb >= 1024) return `${(mb / 1024).toFixed(1)} GB`;
  return `${mb.toFixed(1)} MB`;
}

function heatClass(value, thresholds) {
  if (value >= thresholds[1]) return 'heat-high';
  if (value >= thresholds[0]) return 'heat-mid';
  return '';
}

export default function ProcessesView({ processes, onEndTask }) {
  const [sortKey, setSortKey] = useState('cpu');
  const [sortDir, setSortDir] = useState('desc');
  const [selectedId, setSelectedId] = useState(null);
  const [collapsed, setCollapsed] = useState({});
  const [confirmEndId, setConfirmEndId] = useState(null);

  function toggleSort(key) {
    if (sortKey === key) {
      setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  }

  const grouped = useMemo(() => {
    const groups = {};
    for (const g of GROUP_ORDER) groups[g] = [];
    for (const p of processes) {
      groups[p.group]?.push(p);
    }
    for (const g of GROUP_ORDER) {
      groups[g].sort((a, b) => {
        const dir = sortDir === 'desc' ? -1 : 1;
        if (sortKey === 'name') return dir * a.name.localeCompare(b.name);
        return dir * (a[sortKey] - b[sortKey]);
      });
    }
    return groups;
  }, [processes, sortKey, sortDir]);

  const totals = useMemo(() => {
    return {
      cpu: processes.reduce((s, p) => s + p.cpu, 0),
      mem: processes.reduce((s, p) => s + p.memMB, 0),
      disk: processes.reduce((s, p) => s + p.diskMBps, 0),
      net: processes.reduce((s, p) => s + p.netKbps, 0),
    };
  }, [processes]);

  const SortHeader = ({ sortKeyName, label, align = 'right' }) => (
    <th
      className={`proc-th proc-th-${align}${sortKey === sortKeyName ? ' proc-th-active' : ''}`}
      onClick={() => toggleSort(sortKeyName)}
      role="columnheader"
      aria-sort={sortKey === sortKeyName ? (sortDir === 'desc' ? 'descending' : 'ascending') : 'none'}
    >
      <button type="button" className="proc-th-btn">
        {label}
        {sortKey === sortKeyName && (
          <span className="sort-arrow">{sortDir === 'desc' ? ' \u25BE' : ' \u25B4'}</span>
        )}
      </button>
    </th>
  );

  return (
    <div className="processes-view">
      <table className="proc-table">
        <thead>
          <tr>
            <SortHeader sortKeyName="name" label="Nomi" align="left" />
            <SortHeader sortKeyName="cpu" label="CPU" />
            <SortHeader sortKeyName="memMB" label="Xotira" />
            <SortHeader sortKeyName="diskMBps" label="Disk" />
            <SortHeader sortKeyName="netKbps" label="Tarmoq" />
            <SortHeader sortKeyName="gpuPercent" label="GPU" />
          </tr>
        </thead>
        {GROUP_ORDER.map((groupName) => (
          <tbody key={groupName}>
            <tr
              className="group-row"
              onClick={() =>
                setCollapsed((c) => ({ ...c, [groupName]: !c[groupName] }))
              }
            >
              <td colSpan={6}>
                <span className="group-caret">
                  {collapsed[groupName] ? '\u25B8' : '\u25BE'}
                </span>
                {groupName}
                <span className="group-count">({grouped[groupName].length})</span>
              </td>
            </tr>
            {!collapsed[groupName] &&
              grouped[groupName].map((p) => (
                <tr
                  key={p.id}
                  className={`proc-row${selectedId === p.id ? ' proc-row-selected' : ''}`}
                  onClick={() => setSelectedId(p.id)}
                  onDoubleClick={() => setConfirmEndId(p.id)}
                >
                  <td className="proc-name-cell">
                    <span className="proc-dot" aria-hidden="true" />
                    <span className="proc-name">{p.name}</span>
                    {p.subProcessCount > 1 && (
                      <span className="proc-sub">({p.subProcessCount})</span>
                    )}
                  </td>
                  <td className={`proc-td-right ${heatClass(p.cpu, [30, 60])}`}>
                    {p.cpu.toFixed(1)}%
                  </td>
                  <td className={`proc-td-right ${heatClass(p.memMB, [500, 1200])}`}>
                    {fmtMem(p.memMB)}
                  </td>
                  <td className={`proc-td-right ${heatClass(p.diskMBps, [10, 30])}`}>
                    {p.diskMBps.toFixed(1)} MB/s
                  </td>
                  <td className={`proc-td-right ${heatClass(p.netKbps, [200, 600])}`}>
                    {p.netKbps.toFixed(0)} Kbps
                  </td>
                  <td className={`proc-td-right ${heatClass(p.gpuPercent, [20, 50])}`}>
                    {p.gpuPercent.toFixed(1)}%
                  </td>
                </tr>
              ))}
          </tbody>
        ))}
      </table>

      {confirmEndId !== null && (
        <div className="modal-backdrop" onClick={() => setConfirmEndId(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <p className="modal-title">Vazifani yakunlash</p>
            <p className="modal-text">
              Bu jarayonni majburan yopishni xohlaysizmi? Saqlanmagan ma'lumotlar yo'qolishi mumkin.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  onEndTask(confirmEndId);
                  setConfirmEndId(null);
                  setSelectedId(null);
                }}
              >
                Vazifani yakunlash
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setConfirmEndId(null)}>
                Bekor qilish
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="proc-footer-bar">
        <button
          type="button"
          className="btn btn-primary btn-end-task"
          disabled={selectedId === null}
          onClick={() => setConfirmEndId(selectedId)}
        >
          Vazifani yakunlash
        </button>
        <div className="proc-totals">
          <span>Jami CPU: {totals.cpu.toFixed(0)}%</span>
          <span>Xotira: {fmtMem(totals.mem)}</span>
          <span>Disk: {totals.disk.toFixed(1)} MB/s</span>
          <span>Tarmoq: {totals.net.toFixed(0)} Kbps</span>
        </div>
      </div>
    </div>
  );
}
