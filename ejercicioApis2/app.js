

const apiKey = '9741ba0fa5a9204a2d80ecee1c356690'; 
const btnBuscar = document.getElementById('btnBuscar');
const inputCiudad = document.getElementById('inputCiudad');
const contenedorResultados = document.getElementById('divContainer');

btnBuscar.addEventListener('click', () => {
  const ciudad = inputCiudad.value.trim();

  if (ciudad === '') {
    alert('Por favor ingresa una ciudad');
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`)
    .then(response => {
      if (!response.ok) throw new Error("Ciudad no encontrada");
      return response.json();
    })
    .then(data => {
      const { name, main, weather } = data;
      contenedorResultados.classList.remove('hidden');
      contenedorResultados.innerHTML = `
        <h2>${name}</h2>
        <p><strong>Temperatura:</strong> ${main.temp} °C</p>
        <p><strong>Clima:</strong> ${weather[0].description}</p>
        <img src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png" alt="icono clima"/>
      `;
    })
    .catch(error => {
      contenedorResultados.classList.remove('hidden');
      contenedorResultados.innerHTML = `<p style="color:red;">❌ ${error.message}</p>`;
    });
});
