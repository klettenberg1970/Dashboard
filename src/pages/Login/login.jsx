import { useState } from 'react';
import { useNavigate } from 'react-router';
import './login.css';

const API = import.meta.env.VITE_API_URL;

export default function Login({ onLoginSuccess }) {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await fetch(`${API}/api/passwort`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password }),
            });

            const data = await response.json();
           
            if (data.message === true) {
                sessionStorage.setItem('token', data.token);
                onLoginSuccess?.();
                navigate('/', { replace: true });
            } else {
                setError('Falsches Passwort.');
            }
        } catch {
            setError('Anmeldung fehlgeschlagen. Bitte erneut versuchen.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h3>Login</h3>

                <div className="login-field">
                    <label htmlFor="password">Passwort</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                            if (error) setError('');
                        }}
                        placeholder="Passwort eingeben"
                        autoComplete="current-password"
                        required
                    />
                </div>

                {error && (
                    <p role="alert" className="login-error">
                        {error}
                    </p>
                )}

                <button type="submit" className="login-button" disabled={isLoading}>
                    {isLoading ? 'Anmelden...' : 'Anmelden'}
                </button>

                <p className="login-hint">
                    Hinweis: Wegen eines Cold Starts bei Google Cloud kann die Antwort ein paar Sekunden dauern.
                </p>
            </form>
        </div>
    );
}