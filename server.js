const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Exemple route register
app.post('/api/auth/register', (req, res) => {
  const { nom, email, motDePasse } = req.body;
  if (!nom || !email || !motDePasse) {
    return res.status(400).json({ success: false, message: "Champs manquants" });
  }

  // Simulation utilisateur créé
  return res.json({
    success: true,
    message: "Utilisateur créé avec succès",
    token: "FAKE_TOKEN",
    user: { id: "1", nom, email }
  });
});

// Exemple route login
app.post('/api/auth/login', (req, res) => {
  const { email, motDePasse } = req.body;
  if (email === "test@test.com" && motDePasse === "123456") {
    return res.json({
      success: true,
      token: "FAKE_TOKEN",
      user: { id: "1", nom: "Test User", email }
    });
  }
  return res.status(401).json({ success: false, message: "Email ou mot de passe incorrect" });
});

// Exemple route produits
app.get('/api/products', (req, res) => {
  res.json([
    { id: 1, nom: "Produit A", prix: 100 },
    { id: 2, nom: "Produit B", prix: 200 },
  ]);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
