export default function UsersView({ metrics }) {
  return (
    <div className="users-view">
      <table className="simple-table">
        <thead>
          <tr>
            <th className="th-left">Foydalanuvchi</th>
            <th>CPU</th>
            <th>Xotira</th>
            <th>Disk</th>
            <th>Tarmoq</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="td-left">Administrator (faol)</td>
            <td>{metrics.cpu.total.toFixed(0)}%</td>
            <td>{metrics.ram.usedGB.toFixed(1)} GB</td>
            <td>{metrics.disk.activeTimePercent.toFixed(0)}%</td>
            <td>{(metrics.network.receiveKbps / 1000).toFixed(1)} Mbps</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
