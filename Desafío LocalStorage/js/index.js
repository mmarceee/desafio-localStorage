// key usada en localStorage
const STORAGE_KEY = 'desafio_localStorage_dato';

const input = document.getElementById('inputText');
const button = document.getElementById('buttonText');

// Crea un pequeño elemento para mostrar mensajes al usuario (sin alerts)
let message = document.getElementById('saveMessage');
if (!message) {
	message = document.createElement('div');
	message.id = 'saveMessage';
	message.style.marginTop = '8px';
	message.style.fontFamily = 'sans-serif';
	message.style.fontSize = '0.95rem';
	button.insertAdjacentElement('afterend', message);
}

function showMessage(text, ok = true) {
	message.textContent = text;
	message.style.color = ok ? 'green' : 'crimson';
}

function saveToLocalStorage() {
	const value = input.value.trim();
	if (!value) {
		showMessage('Por favor ingresa un valor antes de guardar.', false);
		return;
	}

	try {
		localStorage.setItem(STORAGE_KEY, value);
		showMessage('Dato guardado correctamente. Puedes abrir data.html para verlo.');
		// opcional: limpiar input
		// input.value = '';
	} catch (err) {
		console.error('Error guardando en localStorage:', err);
		showMessage('Error al guardar el dato.', false);
	}
}

button.addEventListener('click', saveToLocalStorage);
input.addEventListener('keyup', function (e) {
	if (e.key === 'Enter') saveToLocalStorage();
});
