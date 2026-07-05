const APP_HISTORY = [
  { name: 'Google Chrome', cpuTime: '4:12:08', network: '1.2 GB', metered: '0 MB' },
  { name: 'Visual Studio Code', cpuTime: '2:47:33', network: '340 MB', metered: '0 MB' },
  { name: 'Spotify', cpuTime: '1:58:12', network: '780 MB', metered: '0 MB' },
  { name: 'Telegram Desktop', cpuTime: '0:41:56', network: '210 MB', metered: '0 MB' },
  { name: 'Discord', cpuTime: '1:22:47', network: '95 MB', metered: '0 MB' },
  { name: 'Microsoft Store', cpuTime: '0:03:11', network: '12 MB', metered: '0 MB' },
];

export default function AppHistoryView() {
  return (
    <div className="apphistory-view">
      <p className="apphistory-note">
        Resurs ishlatilishi 2026-yil 8-iyundan boshlab hisoblanmoqda.
      </p>
      <table className="simple-table">
        <thead>
          <tr>
            <th className="th-left">Ilova nomi</th>
            <th>CPU vaqti</th>
            <th>Tarmoq</th>
            <th>Chegaralangan tarmoq</th>
          </tr>
        </thead>
        <tbody>
          {APP_HISTORY.map((a) => (
            <tr key={a.name}>
              <td className="td-left">{a.name}</td>
              <td>{a.cpuTime}</td>
              <td>{a.network}</td>
              <td>{a.metered}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" className="btn btn-ghost apphistory-reset">
        Ishlatishni kuzatishni qayta boshlash
      </button>
    </div>
  );
}
