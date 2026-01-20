import React from 'react';
import {Link} from 'react-router-dom';

function NotFound() {
    return (
        <div style={{
            textAlign: 'center',
            padding: '50px',
            fontFamily: 'Arial, sans-serif'
        }}>
            <h1 style={{ fontSize: '72px', color: '#ff4757' }}>404</h1>
            <h2>Oups ! La page est introuvable.</h2>
            <p>Il semble que vous vous soyez perdu en chemin.</p>
            <Link to="/" style={{
                textDecoration: 'none',
                color: '#2f3542',
                fontWeight: 'bold',
                border: '1px solid #2f3542',
                padding: '10px 20px',
                borderRadius: '5px'
            }}>
                Retourner à l'accueil
            </Link>
        </div>
    );
}

export default NotFound;