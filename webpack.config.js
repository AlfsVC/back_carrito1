const path = require('path');

module.exports = {
	mode: 'production',
	entry: './src/app.js', // Cambiar a app.js si es tu archivo principal
	target: 'node', // Indicar que el entorno de destino es Node.js
	output: {
		path: path.resolve(__dirname, 'dist'), // Carpeta de salida para los archivos generados
		filename: 'bundle.js', // Nombre del archivo de salida
	},
	module: {
		rules: [
			{
				test: /\.js$/, // Aplica la transformación a los archivos JavaScript
				exclude: /node_modules/
			}
		]
	}
};
