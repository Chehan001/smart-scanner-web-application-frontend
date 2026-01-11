function BleList({ devices }) {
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
            <h2 className="title" style={{ fontSize: '1.5rem' }}>Bluetooth Devices</h2>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Address</th>
                        <th>Type</th>
                        <th>RSSI</th>
                        <th>Quality</th>
                    </tr>
                </thead>
                <tbody>
                    {devices.map((d, i) => (
                        <tr key={i}>
                            <td style={{ fontWeight: 'bold' }}>{d.name}</td>
                            <td style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{d.address}</td>
                            <td>{d.type}</td>
                            <td>{d.rssi} dBm</td>
                            <td><span className={`badge ${getQualityClass(d.signal_quality)}`}>{d.signal_quality}</span></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default BleList;
