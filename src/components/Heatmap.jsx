import { useState, useEffect } from 'react';
import axios from 'axios';

function Heatmap() {
    const [image, setImage] = useState(null);
    const [x, setX] = useState(0);
    const [y, setY] = useState(0);
    const [signal, setSignal] = useState(-50); 

    const refreshMap = async () => {
        try {
            const res = await axios.get('http://localhost:8000/heatmap');
            if (res.data.image) {
                setImage(`data:image/png;base64,${res.data.image}`);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const addPoint = async () => {
        try {
            await axios.post('http://localhost:8000/heatmap/point', { x: Number(x), y: Number(y), signal: Number(signal) });
            refreshMap();
        } catch (err) {
            console.error(err);
        }
    };

    const clearMap = async () => {
        await axios.delete('http://localhost:8000/heatmap');
        setImage(null);
    }

    useEffect(() => {
        refreshMap();
    }, []);

    return (
        <div className="glass-panel">
            <h2 className="title" style={{ fontSize: '1.5rem' }}>Signal Heatmap</h2>
            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                <input type="number" placeholder="X" value={x} onChange={e => setX(e.target.value)} style={{ padding: '8px', borderRadius: '4px' }} />
                <input type="number" placeholder="Y" value={y} onChange={e => setY(e.target.value)} style={{ padding: '8px', borderRadius: '4px' }} />
                <input type="number" placeholder="Signal (dBm)" value={signal} onChange={e => setSignal(e.target.value)} style={{ padding: '8px', borderRadius: '4px' }} />
                <button className="btn" onClick={addPoint}>Add Point</button>
                <button className="btn" style={{ background: 'var(--danger)' }} onClick={clearMap}>Clear</button>
            </div>

            <div style={{ background: '#000', borderRadius: '16px', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {image ? (
                    <img src={image} alt="Signal Heatmap" style={{ maxWidth: '100%', borderRadius: '16px' }} />
                ) : (
                    <span style={{ color: 'var(--text-secondary)' }}>No Data Points Yet</span>
                )}
            </div>
        </div>
    );
}

export default Heatmap;
