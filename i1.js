function getweather() {
    let city = document.getElementById("city")

    showWeather(city.value)
}
async function showWeather(city) {
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '6cb91bdbd8msh68284849cf8f2c9p170b98jsn4c417f187588',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };


    try {
        const response = await fetch(url, options);

        if (!response) {
            throw new Error("weather not display")

        }
        const result = await response.json()
        getdata(result)
    } catch (error) {
        console.log(error);
    }
}
function getdata(result) {
    let item = document.getElementById('main')
    item.innerHTML =
        ` <p>city:${result.name}</p>
    <p>temperature:${result.main.temp}</p>

    `

}