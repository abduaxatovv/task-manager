import { useEffect, useRef, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import ProcessesView from './components/ProcessesView.jsx';
import PerformanceView from './components/PerformanceView.jsx';
import AppHistoryView from './components/AppHistoryView.jsx';
import StartupView from './components/StartupView.jsx';
import UsersView from './components/UsersView.jsx';
import DetailsView from './components/DetailsView.jsx';
import ServicesView from './components/ServicesView.jsx';
import { createMetricsState, stepMetrics } from './utils/metrics.js';
import { buildInitialProcesses, stepProcesses } from './utils/processes.js';
import './App.css';

const HISTORY_LENGTH = 60;

function pushHistory(arr, value) {
  const next = [...arr, value];
  if (next.length > HISTORY_LENGTH) next.shift();
  return next;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('processes');
  const [metrics, setMetrics] = useState(createMetricsState);
  const [processes, setProcesses] = useState(buildInitialProcesses);
  const [history, setHistory] = useState({
    cpu: Array(HISTORY_LENGTH).fill(15),
    ram: Array(HISTORY_LENGTH).fill(14),
    gpu: Array(HISTORY_LENGTH).fill(8),
    disk: Array(HISTORY_LENGTH).fill(4),
    network: Array(HISTORY_LENGTH).fill(300),
  });
  const [clock, setClock] = useState(() => new Date());

  const metricsRef = useRef(metrics);
  metricsRef.current = metrics;

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => {
        const next = stepMetrics(prev);
        setHistory((h) => ({
          cpu: pushHistory(h.cpu, next.cpu.total),
          ram: pushHistory(h.ram, next.ram.usedGB),
          gpu: pushHistory(h.gpu, next.gpu.util),
          disk: pushHistory(h.disk, next.disk.activeTimePercent),
          network: pushHistory(h.network, next.network.receiveKbps),
        }));
        return next;
      });
      setProcesses((prev) => stepProcesses(prev));
      setClock(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  function handleEndTask(id) {
    setProcesses((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="tm-shell">
      <header className="tm-titlebar">
        <span className="tm-titlebar-label">Vazifalar menejeri</span>
      </header>

      <div className="tm-body">
        <Sidebar active={activeTab} setActive={setActiveTab} />

        <main className="tm-content">
          {activeTab === 'processes' && (
            <ProcessesView processes={processes} onEndTask={handleEndTask} />
          )}
          {activeTab === 'performance' && (
            <PerformanceView metrics={metrics} history={history} />
          )}
          {activeTab === 'apphistory' && <AppHistoryView />}
          {activeTab === 'startup' && <StartupView />}
          {activeTab === 'users' && <UsersView metrics={metrics} />}
          {activeTab === 'details' && <DetailsView processes={processes} />}
          {activeTab === 'services' && <ServicesView />}
        </main>
      </div>

      <footer className="tm-statusbar">
        <span>Kamroq tafsilot</span>
        <span className="tm-statusbar-clock">
          {clock.toLocaleTimeString('uz-UZ', { hour12: false })}
        </span>
      </footer>
    </div>
  );
}
