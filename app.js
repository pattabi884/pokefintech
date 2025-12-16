require('dotenv').config();
const express = require('express');
const app = express();
const PORT = 3000
const cors = require("cors");
app.use(cors());

app.use(express.json());



const authRoutes = require('./src/routes/authRoutes');

const pokemonRoutes = require('./src/routes/pokemonRoutes');

const tradeRoutes = require('./src/routes/tradeRoutes');
app.use('/auth', authRoutes);
app.use('/pokemon', pokemonRoutes);
// ... other imports
// ... after other app.use calls
app.use('/trade', tradeRoutes);



app.get('/', (req, res) =>{
    res.send('Welcome to pokedex');

});



app.listen(PORT, () =>{
    console.log('pokedex is running on 3000');
});