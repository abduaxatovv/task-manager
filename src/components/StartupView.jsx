import { useState } from 'react';

const INITIAL_STARTUP = [
  { name: 'OneDrive', publisher: 'Microsoft Corporation', enabled: true, impact: 'Yuqori' },
  { name: 'Spotify', publisher: 'Spotify AB', enabled: true, impact: "O'rta" },
  { name: 'Telegram Desktop', publisher: 'Telegram FZ-LLC', enabled: true, impact: 'Past' },
  { name: 'NVIDIA GeForce Experience', publisher: 'NVIDIA Corporation', enabled: false, impact: 'Yuqori' },
  { name: 'Steam', publisher: 'Valve Corporation', enabled: false, impact: "O'rta" },
  { name: 'Windows Security notification', publisher: 'Microsoft Corporation', enabled: true, impact: 'Past' },
];

function impactClass(impact) {
  if (impact === 'Yuqori') return 'impact-high';
  if (impact === "O'rta") return 'impact-mid';
  return 'impact-low';
}

export default function StartupView() {
  const [apps, setApps] = useState(INITIAL_STARTUP);

  function toggle(name) {
    setApps((prev) =>
      prev.map((a) => (a.name === name ? { ...a, enabled: !a.enabled } : a))
    );
  }

  return (
    <div className="startup-view">
      <table className="simple-table">
        <thead>
          <tr>
            <th className="th-left">Nomi</th>
            <th className="th-left">Ishlab chiqaruvchi</th>
            <th>Holati</th>
            <th>Ishga tushish ta'siri</th>
          </tr>
        </thead>
        <tbody>
          {apps.map((a) => (
            <tr key={a.name}>
              <td className="td-left">{a.name}</td>
              <td className="td-left td-muted">{a.publisher}</td>
              <td>
                <button
                  type="button"
                  className={`status-toggle${a.enabled ? ' status-toggle-on' : ''}`}
                  onClick={() => toggle(a.name)}
                  aria-pressed={a.enabled}
                >
                  {a.enabled ? 'Yoqilgan' : "O'chirilgan"}
                </button>
              </td>
              <td>
                <span className={`impact-tag ${impactClass(a.impact)}`}>{a.impact}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
