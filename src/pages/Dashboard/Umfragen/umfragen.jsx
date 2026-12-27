import { useState, useEffect } from 'react';
import './umfragen.css'

const API = import.meta.env.VITE_API_URL;
const STORAGE_KEY = 'umfragen-bundestag';

export default function Umfragen() {
    const [umfragen, setUmfragen] = useState({});
    const [loading, setLoading] = useState(true);

    const handleAuswahl = async (id) => {
        const response = await fetch(`${API}/api/umfragen/${id}`);
        const data = await response.json();

        setUmfragen(data || {});
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data || {}));
        setLoading(false);
    }

    useEffect(() => {
        // 1. Cache prüfen – nur JSON.parse ist abgesichert
        const cached = sessionStorage.getItem(STORAGE_KEY);
        if (cached) {
            try {
                setUmfragen(JSON.parse(cached));
                setLoading(false);
                return;
            } catch {
                sessionStorage.removeItem(STORAGE_KEY);
                // kaputter Cache → weiter zum Fetch
            }
        }

        // 2. Sonst laden
        handleAuswahl(0);
    }, []);

    return (
        <>
            {loading ? (
                <div className='start-card'>
                    <h3> Umfragedaten werden geladen ...</h3>
                </div>
            ) : (
                <div className="start-card">
                    <p className='titel-zeile'>
                        <span className='titel-label'>Bundestag</span>
                        <span className='titel-wert'>
                            {new Date(umfragen.veroeffentlichung).toLocaleDateString('de-DE')}
                        </span>
                    </p>

                    {Object.values(umfragen.ergebnisse ?? {})
                        .sort((a, b) => b.prozent - a.prozent)
                        .map((partei) => (
                            <p key={partei.kurzform} className="ergebnis-zeile">
                                <span className="ergebnis-label">{partei.kurzform}</span>
                                <span className="ergebnis-wert">{partei.prozent} %</span>
                            </p>
                        ))}
                </div>
            )}
        </>
    )
}