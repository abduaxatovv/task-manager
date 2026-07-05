const SERVICES = [
  { name: 'AudioEndpointBuilder', desc: 'Windows Audio Endpoint Builder', status: 'Ishlamoqda' },
  { name: 'BITS', desc: 'Background Intelligent Transfer Service', status: 'Ishlamoqda' },
  { name: 'Dnscache', desc: 'DNS Client', status: 'Ishlamoqda' },
  { name: 'Spooler', desc: 'Print Spooler', status: 'Ishlamoqda' },
  { name: 'W32Time', desc: 'Windows Time', status: 'Ishlamoqda' },
  { name: 'WSearch', desc: 'Windows Search', status: 'Ishlamoqda' },
  { name: 'wuauserv', desc: 'Windows Update', status: "To'xtatilgan" },
  { name: 'XblAuthManager', desc: 'Xbox Live Auth Manager', status: "To'xtatilgan" },
  { name: 'NVDisplay.ContainerLocalSystem', desc: 'NVIDIA Display Container LS', status: 'Ishlamoqda' },
  { name: 'Bluetooth Support Service', desc: 'Bluetooth Support Service', status: 'Ishlamoqda' },
];

export default function ServicesView() {
  return (
    <div className="services-view">
      <table className="simple-table">
        <thead>
          <tr>
            <th className="th-left">Nomi</th>
            <th className="th-left">Tavsif</th>
            <th className="th-left">Holati</th>
          </tr>
        </thead>
        <tbody>
          {SERVICES.map((s) => (
            <tr key={s.name}>
              <td className="td-left td-mono">{s.name}</td>
              <td className="td-left">{s.desc}</td>
              <td className="td-left">
                <span className={`service-dot ${s.status === 'Ishlamoqda' ? 'service-dot-on' : ''}`} />
                {s.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
