import { useState, useEffect } from 'react';
import { Obsidian } from '../utils/googleDriveClass.js';
import ObsidianContainer from './obsidianContainer.jsx';
import ShowMd from './showMd.jsx';
import Select from '../../../components/Dropdown/select';
import Erfolgsmeldung from './erfolgsmeldung.jsx';

import './obsidianShow.css';

const OBSIDIAN_ID = import.meta.env.VITE_OBSIDIAN_ID;

export default function ObsidianShow() {
  const [ordnerNamen, setOrdnerNamen] = useState([]);
  const [ordnerInhalt, setOrdnerInhalt] = useState(null);
  const [isloaded, setIsloaded] = useState(false);
  const [mdId, setMdId] = useState('');
  const [mdDatei, setMdDatei] = useState('');
  const [mdDateiSichtbar, setMdDateiSichtbar] = useState(false);
  const [erfolgsmeldung, SetErfolgsmeldung] = useState(false);

  useEffect(() => {
    const laden = async () => {
      const obsidianObjekt = new Obsidian();
      const data = await obsidianObjekt.getKompletteDateien(OBSIDIAN_ID);

      setOrdnerNamen(data.ordner);
      setIsloaded(true);
    };
    laden();
  }, []);

  const handleselection = (selectedValue) => {
    const ausgewaehlterOrdner = ordnerNamen.find((ordner) => ordner.name === selectedValue);
    setOrdnerInhalt(ausgewaehlterOrdner ? ausgewaehlterOrdner.inhalt : null);
  };

  const handleClose = async () => {
    setMdDateiSichtbar(false);
    SetErfolgsmeldung(false);
    setMdDatei('');
    setMdId('');
  }

  const handleMdAuswahl = async (id) => {
    setMdDatei('');
    setMdId(id);
    const obsidianObjekt = new Obsidian();
    const data = await obsidianObjekt.getMdByID(id);

    setMdDatei(data.singleDatei);
    setMdDateiSichtbar(true);
  }

  const handleAktualisierung = async (text, id) => {
    console.log(text);

    const obsidianObjekt = new Obsidian();
    const data = await obsidianObjekt.updateMdDatei(text, id)
    if (data.message) {
      SetErfolgsmeldung(true)
      setTimeout(() => handleClose(), 3000);
    }

  }

  if (!isloaded) {
    return <div style={{ textAlign: 'center', marginTop: '5rem' }}>Lade Obsidian-Daten...</div>;
  }

  return (
    <>
      <Select daten={ordnerNamen
        .map((ordner) => ordner.name)
        .filter((name) => name !== '.obsidian')
        .sort((a, b) => a.localeCompare(b))}
        className="obsidian-dropdown"
        onAuswahl={handleselection} />

      {ordnerInhalt && <ObsidianContainer
        ordnerInhalt={ordnerInhalt}
        onMdAuswahl={handleMdAuswahl} />}

      <ShowMd mdDatei={mdDatei}
        mdDateiSichtbar={mdDateiSichtbar}
        onClose={handleClose}
        mdId={mdId}
        onSave={handleAktualisierung}
        erfolgsmeldung={erfolgsmeldung} />

      {erfolgsmeldung && <Erfolgsmeldung />}

      {/* <pre>{JSON.stringify(ordnerNamen, null, 2)}</pre> */}
    </>
  )
}