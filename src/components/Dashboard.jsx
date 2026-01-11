function Dashboard({ data }) {
    const wifiCount = data.wifi_devices?.length || 0;
    const bleCount = data.ble_devices?.length || 0;

    const strongWifi = data.wifi_devices?.filter(d => d.rssi > -60).length || 0;

    return (
        <div className="grid">
            <div className="glass-panel">
                <h3 style={{ color: 'var(--text-secondary)' }}>Wi-Fi Networks</h3>
                <div style={{ fontSize: '3rem', fontWeight: 'bold' }}>{wifiCount}</div>
                <div style={{ color: 'var(--success)' }}>{strongWifi} Strong Signals</div>
            </div>
            <div className="glass-panel">
                <h3 style={{ color: 'var(--text-secondary)' }}>BLE Devices</h3>
                <div style={{ fontSize: '3rem', fontWeight: 'bold' }}>{bleCount}</div>
                <div style={{ color: 'var(--text-secondary)' }}>Nearby Bluetooth</div>
            </div>
            <div className="glass-panel">
                <h3 style={{ color: 'var(--text-secondary)' }}>Last Scan</h3>
                <div style={{ fontSize: '1.2rem', marginTop: '1rem' }}>
                    {data.timestamp ? new Date(data.timestamp).toLocaleTimeString() : 'Never'}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
