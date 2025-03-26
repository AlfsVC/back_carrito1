require('dotenv').config();
const app = require('../back_carro/app/app');
 
const port = process.env.PORT || 3001;

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}/api/v1/`);
});
