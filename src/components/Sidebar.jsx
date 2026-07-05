const TABS = [
  { key: 'processes', label: 'Jarayonlar' },
  { key: 'performance', label: 'Unumdorlik' },
  { key: 'apphistory', label: 'Ilova tarixi' },
  { key: 'startup', label: 'Ishga tushirish' },
  { key: 'users', label: 'Foydalanuvchilar' },
  { key: 'details', label: 'Tafsilotlar' },
  { key: 'services', label: 'Xizmatlar' },
];

export default function Sidebar({ active, setActive }) {
  return (
    <nav className="sidebar" aria-label="Vazifalar menejeri bo'limlari">
      <ul className="sidebar-list">
        {TABS.map((tab) => (
          <li key={tab.key}>
            <button
              type="button"
              className={`sidebar-tab${active === tab.key ? ' sidebar-tab-active' : ''}`}
              onClick={() => setActive(tab.key)}
              aria-current={active === tab.key ? 'page' : undefined}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
