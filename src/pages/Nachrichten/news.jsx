import { useState, useEffect } from 'react';
import Select from '../../components/Dropdown/select';
import RssImage from './rssImage';
import RssAusgeben from './rssAusgeben';
import './news.css';

// const API = 'http://localhost:8080'
const API = import.meta.env.VITE_API_URL;
export default function News() {
    const [feedsnamen, setFeedsnamen] = useState([]);
       const [feeds, setFeeds] = useState({});

    useEffect(() => {
        const fetchRSS = async () => {
            const response = await fetch(`${API}/api/v1/rss/getalledaten`);
            const data = await response.json();
          
           
            const alleNamen = Object.values(data.feeds || {}).flatMap((kategorie) =>
                Object.keys(kategorie || {})
            );
            setFeedsnamen(alleNamen);

        };
        fetchRSS();
    }, []);

   
const handleselection = async (name) => {

  const response = await fetch(`${API}/api/v1/rss/ausgeben`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  const data = await response.json();
 
  
  // NEU: 'feed' könnte undefined sein, wenn kein Feed gefunden wird
  setFeeds(data.feed || []); // ✅ Sicherer Zugriff mit Optional Chaining
};
    return (
        <>

            <Select daten={feedsnamen}
             className="news-dropdown"
             onAuswahl={handleselection} />

           {feeds.image && <RssImage image={feeds.image} />}

              <RssAusgeben feeds ={feeds.items}/>

        </>
    );
}