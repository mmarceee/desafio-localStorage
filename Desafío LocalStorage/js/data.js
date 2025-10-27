// key usada en localStorage (debe coincidir con la de index.js)
const STORAGE_KEY = 'desafio_localStorage_dato';

document.addEventListener('DOMContentLoaded', function () {
	const target = document.getElementById('data');
	if (!target) return;

	try {
		const value = localStorage.getItem(STORAGE_KEY);
		if (value === null || value === '') {
			target.textContent = '(no hay dato guardado)';
			target.style.fontStyle = 'italic';
			target.style.color = '#555';
		} else {
			// mostrar texto tal cual; si más tarde se quiere almacenar objetos, adaptar aquí
			target.textContent = value;
		}
	} catch (err) {
		console.error('Error leyendo localStorage:', err);
		target.textContent = '(error al leer localStorage)';
		target.style.color = 'crimson';
	}
});
