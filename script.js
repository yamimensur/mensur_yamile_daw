var boton = document.getElementById("btnClima")
var ciudad = document.getElementById("ciudad")
var botonLimpiar = document.getElementById("btnLimpiar")


async function llamarApi(ciudad) {
    try {
        var url="https://geocoding-api.open-meteo.com/v1/search?name=CIUDAD&count=1".replace("CIUDAD",ciudad)
        const llamada = await fetch(url)
        const response = await llamada.json()

        if(response.results == null){
            p = document.getElementById("estado")
            p.textContent = "Ciudad no encontrada"
            document.body.appendChild(p)

            return
        }

        var latitud = response.results[0].latitude
        var longitud = response.results[0].longitude

        var url2="https://api.open-meteo.com/v1/forecast?latitude=LAT&longitude=LON&current_weather=true".replace("LAT",latitud).replace("LON",longitud)

        const llamada2 = await fetch(url2)
        const response2 = await llamada2.json()

        const pCiudad = document.createElement("p")
        pCiudad.textContent = "Ciudad ingresada: " + ciudad
        pCiudad.id="pCiudad"
        document.body.appendChild(pCiudad)

        const pTemperatura = document.createElement("p")
        pTemperatura.textContent = "Temperatura: " + response2.current_weather.temperature
        pTemperatura.id="pTemperatura"
        document.body.appendChild(pTemperatura)

        const pViento = document.createElement("p")
        pViento.id="pViento"
        pViento.textContent = "Velocidad del viento: " + response2.current_weather.windspeed
        document.body.appendChild(pViento)

        const pCodigo = document.createElement("p")
        pCodigo.id="pCodigo"
        pCodigo.textContent = "Codigo del clima: " + response2.current_weather.weathercode
        document.body.appendChild(pCodigo)

        document.getElementById("estado").remove()
    } catch (error) {
        p = document.getElementById("estado")
        p.textContent = "Error desconocido"
        document.body.appendChild(p)
    }
   
}


boton.addEventListener("click",(e) => {
    e.preventDefault()
    const p = document.createElement("p")
    p.textContent = "Consultando..."
    p.id="estado"
    document.body.appendChild(p)
    llamarApi(ciudad.value)
    }
)

botonLimpiar.addEventListener("click",(e) => {
    e.preventDefault()
    document.getElementById("pCiudad").remove()
    document.getElementById("pTemperatura").remove()
    document.getElementById("pViento").remove()
    document.getElementById("pCodigo").remove()

    }
)
