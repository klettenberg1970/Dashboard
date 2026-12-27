import ShowMdDateien from './showMdDateien.jsx';
export default function ObsidianContainer({ ordnerInhalt, onMdAuswahl }) {


  return (
    <div className="obsidian-container">

      {/* Ordner mit Dateien */}
      {ordnerInhalt?.ordner && ordnerInhalt.ordner.length > 0 && (
        ordnerInhalt.ordner.map((folderName) => (
          <div key={folderName.id} className="ordner-card">
            <div className="titel">
              <p>{folderName.name}</p>
            </div>

            {/* 📌 onMdAuswahl wird weitergegeben */}
            <ShowMdDateien
              mdDateien={folderName.inhalt}
              onMdAuswahl={onMdAuswahl}  // ← Funktion weiterreichen
            />
          </div>
        ))
      )}

      {/* Einzelne Dateien (ohne Ordner) - NUR anzeigen wenn vorhanden */}
      {ordnerInhalt?.dateien && ordnerInhalt.dateien.length > 0 && (
        <div className='ordner-card'>
          <div className="titel">
            <p>Einzelne Dateien</p>
          </div>
          {ordnerInhalt.dateien.map((datei) => (
            <div key={datei.id}>
              <button
                onClick={() => onMdAuswahl(datei.id)}
              >
                {datei.name}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* <pre>{JSON.stringify(ordnerInhalt, null, 2)}</pre> */}
    </div>
  );
}