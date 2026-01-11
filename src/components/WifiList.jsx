function WifiList({ devices }) {
    if (!devices) return <div>No data</div>;

    const getQualityClass = (q) => {
        switch (q) {
            case 'Excellent': return 'badge-excellent';
            case 'Good': return 'badge-good';
            case 'Weak': return 'badge-weak';
            case 'Poor': return 'badge-poor';
            default: return '';
        }
    };

    return (
        <div className="glass-panel">
            <h2 className="title" style={{ fontSize: '1.5rem' }}>Wi-Fi Networks</h2>
            <table>
                <thead>
                    <tr>
                        <th>SSID</th>
                        <th>BSSID</th>
                        <th>Ch</th>
                        <th>RSSI</th>
                        <th>Quality</th>
                        <th>Enc</th>
                    </tr>
                </thead>
                <tbody>
                    {devices.map((d, i) => (
                        <tr key={i}>
                            <td style={{ fontWeight: 'bold' }}>{d.ssid || '<Hidden>'}</td>
                            <td style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{d.bssid}</td>
                            <td>{d.channel}</td>
                            <td>{d.rssi} dBm</td>
                            <td><span className={`badge ${getQualityClass(d.signal_quality)}`}>{d.signal_quality}</span></td>
                            <td>{d.encryption}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default WifiList;
