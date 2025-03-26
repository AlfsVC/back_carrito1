const path = require('path');

module.exports = {
  mode: 'production',
  entry: './app.js', // Cambiado a app.js
  target: 'node', // Indica que el entorno de destino es Node.js
  output: {
    path: path.resolve(__dirname, 'dist'), // Carpeta de salida para los archivos generados
    filename: 'bundle.js', // Nombre del archivo de salida
  },
  module: {
    rules: [
      {
        test: /\.js$/, // Aplica la transformación a los archivos JavaScript
        exclude: /node_modules/,
      },
    ],
  },
};
