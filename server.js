const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Ruta de conversión
app.post("/convertir", (req, res) => {
    let { valor, tipo } = req.body;
    valor = parseFloat(valor);

    let resultado = 0;

    switch(tipo){
        case "km_m":
            resultado = valor * 1000;
            break;
        case "m_km":
            resultado = valor / 1000;
            break;
        case "kg_g":
            resultado = valor * 1000;
            break;
        case "g_kg":
            resultado = valor / 1000;
            break;
    }

    res.json({ resultado });
});

// Servidor
// Usa el puerto que Render asigna automáticamente
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Servidor corriendo en puerto " + PORT);
});

// Permite servir archivos estáticos (como index.html)
app.use(express.static(__dirname));