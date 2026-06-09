const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());


app.get('/api/messaggio', (req, res) => {
    res.json({ testo: "Connessione riuscita! Questo messaggio arriva dal Server Express." });
});

app.listen(PORT, () => {
    console.log(`Server attivo sulla porta ${PORT}`);
});