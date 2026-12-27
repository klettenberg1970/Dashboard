
import { useState, useEffect } from 'react';
import { getAktuellesWetter } from "./aktuellesWetter.js";
import './wetter.css'

const STORAGE_KEY = 'wetter-aktuell';

export default function Wetter() {
    const [aktuellesWetter, setAktuellesWetter] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // 1. Cache prüfen – nur JSON.parse ist abgesichert
        const cached = sessionStorage.getItem(STORAGE_KEY);
        if (cached) {
            try {
                setAktuellesWetter(JSON.parse(cached));
                setLoading(false);
                return;
            } catch {
                sessionStorage.removeItem(STORAGE_KEY);
                // kaputter Cache → weiter zum Fetch
            }
        }

        // 2. Sonst laden
        const fetchWetter = async () => {
            const wetter = await getAktuellesWetter();
            setAktuellesWetter(wetter);
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(wetter));
            setLoading(false);
        };

        fetchWetter();
    }, []);

    return (
        <>
            {loading ? (
                <div className='start-card'>
                    <h3>Wetterdaten werden geladen ...</h3>
                </div>
            ) : (
                <div className='start-card '>
                    <p className='wetter-zeile'>
                        <span className='wetter-label'>Temperatur</span>
                        <span className='wetter-wert'>{aktuellesWetter} °C</span>
                    </p>
                    <hr />
                </div>
            )}
        </>
    );
}