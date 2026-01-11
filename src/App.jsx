import { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';
import Dashboard from './components/Dashboard';
import WifiList from './components/WifiList';
import BleList from './components/BleList';
import Heatmap from './components/Heatmap';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [scanData, setScanData] = useState({ wifi_devices: [], ble_devices: [] });
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8000/scan/all');
      setScanData(res.data);
    } catch (err) {
      console.error("Scan failed", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData(); 
  }, []);

  return (
    <div className="app-container">
      <nav style={{ padding: '20px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, background: 'linear-gradient(to right, #3b82f6, #10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Smart Scanner</h1>
        <div style={{ display: 'flex', gap: '20px' }}>
          {['dashboard', 'wifi', 'ble', 'heatmap'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: activeTab === tab ? 'var(--accent-primary)' : 'transparent',
                border: 'none',
                color: activeTab === tab ? 'white' : 'var(--text-secondary)',
                padding: '8px 16px',
                borderRadius: '8px',
                cursor: 'pointer',
                textTransform: 'capitalize'
              }}
            >
              {tab}
            </button>
          ))}
        </div>
        <button className="btn" onClick={fetchData} disabled={loading}>
          {loading ? 'Scanning...' : 'Refresh Scan'}
        </button>
      </nav>

      <main className="container" style={{ marginTop: '2rem' }}>
        {activeTab === 'dashboard' && <Dashboard data={scanData} />}
        {activeTab === 'wifi' && <WifiList devices={scanData.wifi_devices} />}
        {activeTab === 'ble' && <BleList devices={scanData.ble_devices} />}
        {activeTab === 'heatmap' && <Heatmap />}
      </main>
    </div>
  );
}

export default App;
