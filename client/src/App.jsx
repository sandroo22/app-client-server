import { useState, useEffect } from 'react'

function App() {
  const [datiDalServer, setDatiDalServer] = useState('In attesa del server...')

  useEffect(() => {
    fetch('http://localhost:5000/api/messaggio')
      .then(risposta => risposta.json())
      .then(data => setDatiDalServer(data.testo))
      .catch(errore => {
        console.error("Errore:", errore);
        setDatiDalServer("Errore di connessione al server.");
      });
  }, [])

  return (
    <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ color: '#61dafb' }}>Il mio Front-end React</h1>
      <p style={{ fontSize: '18px' }}>Stato della comunicazione:</p>
      
      <div style={{ 
        backgroundColor: '#f0f0f0', 
        padding: '20px', 
        display: 'inline-block', 
        borderRadius: '10px',
        border: '1px solid #ccc',
        color: '#333'
      }}>
        <strong>{datiDalServer}</strong>
      </div>
    </div>
  )
}

export default App