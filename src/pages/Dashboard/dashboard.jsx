

import './dashboard.css'

import Wetter from './Wetter/wetter.jsx';
import DatumUndUhrzeit from './Datum/datumUndUhrzeit.jsx';
import Kurse from './Kurse/kurse.jsx';
import Umfragen from './Umfragen/umfragen.jsx'


export default function Dashboard() {

    return (

        <div className="start-container">
           


            <DatumUndUhrzeit />
            <Wetter />
            <Kurse />
            <Umfragen />
        </div>



    );
}