
import { useState } from 'react';
import './filetransfer.css';

export default function ObsidianDateiTransfer({ onTransfer }) {
    const [selectedFile, setSelectedFile] = useState(null);
    const [customName, setCustomName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedFile || !customName.trim()) return;
        const formData = new FormData(e.target);
        onTransfer(formData);
    };

    const isSubmitDisabled = !selectedFile || !customName.trim();

    return (
        <div className="filetransfer-container">
            <form onSubmit={handleSubmit}>
                <div className="file-input-wrapper">
                    <label htmlFor="datei-upload" className="file-upload-label">
                        Datei auswählen
                    </label>
                    <input
                        id="datei-upload"
                        type="file"
                        name="datei"
                        className="file-input-hidden"
                        onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                    />
                    <span className="file-selected-name">
                        {selectedFile ? selectedFile.name : 'Keine Datei ausgewählt'}
                    </span>
                </div>
                <hr />
                <input
                    type="text"
                    name="customName"
                    placeholder="Name"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                />
                <hr />
                <button type="submit" disabled={isSubmitDisabled}>Hochladen</button>
            </form>
        </div>
    )
}