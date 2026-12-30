import { useState, useEffect } from 'react';
import LinksShow from './linksShow';
import LinksFormular from './linksFormular';

import './links.css';
import './linkformular.css'
const API = import.meta.env.VITE_API_URL;

export default function Links() {
  const [links, setLinks] = useState({});
  const [linksEdit, setLinksEdit] = useState(false);
  const kategorien = Object.keys(links);

  useEffect(() => {
    const fetchLinks = async () => {
      const response = await fetch(`${API}/api/v1/links`);
      const data = await response.json();

      setLinks(data);
    };

    fetchLinks();
  }, []);

  const handleAdd = async (name, url, category) => {
    
    const response = await fetch(`${API}/api/v1/links/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, url, category })
    });

    if (response.ok) {
      // Daten neu laden statt reload()
      const newResponse = await fetch(`${API}/api/v1/links`);
      const newData = await newResponse.json();
      setLinksEdit(false)
      setLinks(newData);
    }
  }

  const handleDelete = async (name, url, category) => {

    const response = await fetch(`${API}/api/v1/links/deleteold`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, url, category })
    });

    if (response.ok) {
      // Daten neu laden statt reload()
      const newResponse = await fetch(`${API}/api/v1/links`);
      const newData = await newResponse.json();
      setLinksEdit(false)
      setLinks(newData);
    }
  }

  return (
    <>

      <div className="links-header">
        <button className="links-edit-button"
         onClick={() => setLinksEdit(!linksEdit)}>{linksEdit ? 'Schließen' : 'Bearbeiten'}</button>
      </div>

      {linksEdit && 
      <LinksFormular kategorien={kategorien} onAdd ={handleAdd} />}

      {links && <LinksShow links={links} linksDelete={linksEdit} onDelete={handleDelete} />}
    </>
  );
}