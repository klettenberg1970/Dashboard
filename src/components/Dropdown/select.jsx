

   export default function Select({ daten, className = '', onAuswahl }) {
      
      return (
        <select className={className} onChange={(e) => {onAuswahl(e.target.value);}}>
          <option value="">Bitte wählen</option>
          {daten.map((item, index) => (
            <option key={index} value={item}>
              {item}
            </option>
          ))}
        </select>
      );
    }
   




