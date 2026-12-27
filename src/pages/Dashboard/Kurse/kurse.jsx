
import { useState, useEffect } from 'react';
import { assetArray, anzeigeNamen } from './kursNamen.js';
import './kurse.css';

const API = import.meta.env.VITE_API_URL;
const STORAGE_KEY = 'kurse-einzelkurse';

export default function Kurse() {
    const [kursArray, setKursArray] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // 1. Cache prüfen – nur JSON.parse ist abgesichert
        const cached = sessionStorage.getItem(STORAGE_KEY);
        if (cached) {
            try {
                setKursArray(JSON.parse(cached));
                setLoading(false);
                return;
            } catch {
                sessionStorage.removeItem(STORAGE_KEY);
                // kaputter Cache → weiter zum Fetch
            }
        }

        // 2. Sonst laden
        const fetchAssets = async () => {
            const response = await fetch(`${API}/api/v1/kurse/einzelkurse`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ namen: assetArray }),
            });
            const data = await response.json();

            setKursArray(data.daten);
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data.daten));
            setLoading(false);
        };

        fetchAssets();
    }, []);

    return (
        <>
            {loading ? (
                <div className='start-card'>
                    <h3>Kursdaten werden geladen ...</h3>
                </div>
            ) : (
                <div className="kurs-container start-card">
                    {kursArray.map((asset) => (
                        <div className="kurs-row" key={asset.name}>
                            <span className="kurs-name">
                                {anzeigeNamen[asset.name] ?? asset.name}
                            </span>
                            <span className="kurs-preis">{asset.preis} €</span>
                        </div>
                    ))}
                    <hr />
                </div>
            )}
        </>
    );
}