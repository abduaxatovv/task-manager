export default function DetailsView({ processes }) {
  return (
    <div className="details-view">
      <table className="simple-table details-table">
        <thead>
          <tr>
            <th className="th-left">Nomi</th>
            <th>PID</th>
            <th className="th-left">Holati</th>
            <th className="th-left">Foydalanuvchi</th>
            <th>CPU</th>
            <th>Xotira</th>
          </tr>
        </thead>
        <tbody>
          {processes.map((p) => (
            <tr key={p.id}>
              <td className="td-left">{p.name}</td>
              <td>{p.pid}</td>
              <td className="td-left">Ishlamoqda</td>
              <td className="td-left td-muted">
                {p.group === 'Windows jarayonlari' ? 'SYSTEM' : 'Administrator'}
              </td>
              <td>{p.cpu.toFixed(1)}%</td>
              <td>{p.memMB.toFixed(0)} MB</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
