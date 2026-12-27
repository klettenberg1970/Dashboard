
import { useState, useEffect } from 'react';
import { datum, uhrzeit } from './datum.js';
import './datum.css'

export default function DatumUndUhrzeit() {
    const [zeitpunkt, setZeitpunkt] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => setZeitpunkt(new Date()), 1000);
        return () => clearInterval(interval);
    }, []);

    return ( <div className='start-card'>
   <p className=" datum-zeile" style={{ backgroundColor: 'inherit' }}>
            <span className="datum">{datum(zeitpunkt)}</span>
            <span className="uhrzeit">{uhrzeit(zeitpunkt)}</span>
        </p>
<hr />
    </div>
     
    );
}