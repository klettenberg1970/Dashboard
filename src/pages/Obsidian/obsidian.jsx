import { useState, useEffect } from 'react';
import { Obsidian as ObsidianApi } from './utils/googleDriveClass.js';
import ObsidianContainer from './ObsidianShow/obsidianContainer.jsx';
import ShowMd from './ObsidianShow/showMd.jsx';
import ObsidianCreate from './ObsidianCreate/obsidianCreate.jsx';
import ObsidianDateiTransfer from './ObsidianDateiTranfer/obsidianDateiTransfer.jsx';
import Select from '../../components/Dropdown/select.jsx';
import Erfolgsmeldung from './utils/erfolgsmeldung.jsx';

import './obsidian.css';

const OBSIDIAN_ID = import.meta.env.VITE_OBSIDIAN_ID;

export default function Obsidian() {
  const [ordnerNamen, setOrdnerNamen] = useState([]);
  const [ordnerInhalt, setOrdnerInhalt] = useState(null);
  const [isloaded, setIsloaded] = useState(false);
  const [mdId, setMdId] = useState('');
  const [mdDatei, setMdDatei] = useState('');
  const [aktiveAnsicht, setAktiveAnsicht] = useState(null);
  const [erfolgsmeldung, SetErfolgsmeldung] = useState(false);
  const [fehlermeldung, setFehlermeldung] = useState(false);

  useEffect(() => {
    const laden = async () => {
      const obsidianObjekt = new ObsidianApi();
      const data = await obsidianObjekt.getKompletteDateien(OBSIDIAN_ID);

      setOrdnerNamen(data.ordner);
      setIsloaded(true);
    };
    laden();
  }, []);

  const handleselection = (selectedValue) => {
    setAktiveAnsicht(null);
    const ausgewaehlterOrdner = ordnerNamen.find((ordner) => ordner.name === selectedValue);
    setOrdnerInhalt(ausgewaehlterOrdner ? ausgewaehlterOrdner.inhalt : null);
  };

  const handleClose = async () => {
    setAktiveAnsicht(null);
    SetErfolgsmeldung(false);
    setMdDatei('');
    setMdId('');
  }

  const handleMdAuswahl = async (id) => {
    setMdDatei('');
    setMdId(id);
    const obsidianObjekt = new ObsidianApi();
    const data = await obsidianObjekt.getMdByID(id);

    setMdDatei(data.singleDatei);
    setAktiveAnsicht('md');
  }

  const handleAktualisierung = async (text, id) => {
    

    const obsidianObjekt = new ObsidianApi();
    const data = await obsidianObjekt.updateMdDatei(text, id)
    if (data.message) {
      SetErfolgsmeldung(true)
      setTimeout(() => handleClose(), 3000);
    

      if (data?.message) {
        SetErfolgsmeldung(true);
        setTimeout(() => handleCloseMdDatei(), 3000);
      }
    };

  }

     const handleCreateNewMd = async (name, text) => {
       const obsidianObjekt = new ObsidianApi();
      const ordnerData = await obsidianObjekt.getOrdnerIdByName('Inbox');
      const id = ordnerData.ordner.id;
    

   
      const data = await obsidianObjekt.createNewMdDatei(id, name, text);

      if (data?.message) {
        const aktuelleDaten = await obsidianObjekt.getKompletteDateien(OBSIDIAN_ID);
        setOrdnerNamen(aktuelleDaten.ordner);

        SetErfolgsmeldung(true);
        setTimeout(() => handleClose(), 3000);
      }
       if (data?.message) {
      SetErfolgsmeldung(true);
      setTimeout(() => handleClose(), 3000);
    }
     }

      const handleTransferComplete = async (formData) => {
        
    
        const datei = formData.get('datei');
        const name = formData.get('customName');
    
        const obsidianObjekt = new ObsidianApi();
        const data = await obsidianObjekt.fileTransfer(datei, name);
    
        if (data?.success) {

           SetErfolgsmeldung(true);
            setTimeout(() => {
                SetErfolgsmeldung(false);
            }, 3000);

            setAktiveAnsicht(null);
            const aktuelleDaten = await obsidianObjekt.getKompletteDateien(OBSIDIAN_ID);
            setOrdnerNamen(aktuelleDaten.ordner);

           
        } else if (data?.message === false || !data?.success) {
            setFehlermeldung(true);
            setTimeout(() => {
                setFehlermeldung(false);
            }, 3000);
        }
    
        
    };


  if (!isloaded) {
    return <div style={{ textAlign: 'center', marginTop: '5rem' }}>Lade Obsidian-Daten...</div>;
  }

  return (
    <>

      <div className='obsidian-menu'>

        <button
          onClick={() => setAktiveAnsicht((prev) => (prev === 'neu' ? null : 'neu'))}>
          NEU
        </button>
        <Select daten={ordnerNamen
          .map((ordner) => ordner.name)
          .filter((name) => name !== '.obsidian')
          .sort((a, b) => a.localeCompare(b))}
          className="obsidian-dropdown"
          onAuswahl={handleselection} />

        <button
          onClick={() => setAktiveAnsicht((prev) => (prev === 'transfer' ? null : 'transfer'))}
        >Dateitransfer</button>

      </div>


      {ordnerInhalt && aktiveAnsicht !== 'neu' && aktiveAnsicht !== 'transfer' && (
        <ObsidianContainer
          ordnerInhalt={ordnerInhalt}
          onMdAuswahl={handleMdAuswahl} />
      )}

      <ShowMd mdDatei={mdDatei}
        mdDateiSichtbar={aktiveAnsicht === 'md'}
        onClose={handleClose}
        mdId={mdId}
        onSave={handleAktualisierung}
        erfolgsmeldung={erfolgsmeldung} />


      {aktiveAnsicht === 'neu' && <ObsidianCreate
        onCreate={handleCreateNewMd}
        onClose={handleClose}
        erfolgsmeldung={erfolgsmeldung}
      />}

      {aktiveAnsicht === 'transfer' && <ObsidianDateiTransfer
      onTransfer={handleTransferComplete} />}

      {erfolgsmeldung && <Erfolgsmeldung />}

           {fehlermeldung && (
        <div style={{ color: 'red', fontWeight: 'bold', margin: '10px 0', textAlign: 'center' }}>
            <h3>Upload hat nicht geklappt</h3>
        </div>
    )}

      {/* <pre>{JSON.stringify(ordnerNamen, null, 2)}</pre> */}
    </>
  )
}