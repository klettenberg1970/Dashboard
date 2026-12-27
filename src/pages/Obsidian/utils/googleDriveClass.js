

const API = import.meta.env.VITE_API_URL;

export class Obsidian {

  async getKompletteDateien(id) {
    const response = await fetch(`${API}/api/v1/obsidian/komplett/${id}`);
    const daten = await response.json();
    return daten;
  }

  async getOrdnerIdByName(name) {
    const response = await fetch(`${API}/api/v1/obsidian/ordnername/${name}`);
    const daten = await response.json();
    return daten;
  }

  async getDatenByOrdnerID(id) {
    const res = await fetch(`${API}/api/obsidian/dateien/${id}`);
    const daten = await res.json();
    return daten;
  }

  async getMdByID(id) {
    const res = await fetch(`${API}/api/obsidian/datei/${id}`);
    const daten = await res.json();
    return daten;
  }

  async updateMdDatei(text, id) {

    const response = await fetch(`${API}/api/v1/obsidian/update`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text: text, id: id })
    });

    const data = await response.json();
    return data
  }


  async createNewMdDatei(id,name ,text) {

    const response = await fetch(`${API}/api/v1/obsidian/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({  id: id ,name: name, text: text})
    });

    const data = await response.json();
    return data
  }

async fileTransfer(datei, name) {

    // 1. FormData-Objekt erstellen
    const formData = new FormData();
    
    // 2. Datei und Name anhängen (Schlüssel 'datei' und 'customName' wie im Backend!)
    formData.append('datei', datei);
    formData.append('customName', name);

    // 3. Fetch-Aufruf ohne Content-Type Header!
    const response = await fetch(`${API}/api/v1/obsidian/speichern`, {
        method: 'POST',
        body: formData,
    });

    const data = await response.json();
    return data;
}

}
