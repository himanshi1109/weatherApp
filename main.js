// let form = document.querySelector('form')
// let input = document.querySelector('input')
// let h1 = document.querySelector('h1')
// let h2 = document.querySelector('h2')
// let p = document.querySelector('p')
// let img = document.querySelector('img')



// const fetchWeather = async (e) => {
//     e.preventDefault()
//    
//     const data = await response.json();
//     h1.innerText = data.current.temp_c + "°C"
//     h2.innerText = data.location.name
//     img.setAttribute('src' , data.current.condition.icon)
//     p.innerText = data.current.condition.text
// }

// form.addEventListener("submit", fetchWeather)





let form = document.querySelector('form')
let input = document.querySelector('input')
let h1 = document.querySelector('h1')
let h2 = document.querySelector('h2')
let img = document.querySelector('img')
let p = document.querySelector('p')
let weatherCard = document.querySelector('#weatherCard')
let errorHeading = document.querySelector('#errorHeading')
let today = document.querySelector('#today')
let todayIcon = document.querySelector('#todayIcon')
let todayIcons = document.querySelector('#todayIcons')
let todayTemp = document.querySelector('#todayTemp')
let todayTemperature = document.querySelector('#todayTemperature')
let todayCond = document.querySelector('#todayCond')
let todayCondition = document.querySelector('#todayCondition')
let tomorrow = document.querySelector('#tomorrow')
let tomorrowIcon = document.querySelector('#tomorrowIcon')
let tomorrowTemp = document.querySelector('#tomorrowTemp')
let tomorrowCond = document.querySelector('#tomorrowCond')
let after = document.querySelector('#after')
let afterIcon = document.querySelector('#afterIcon')
let afterTemp = document.querySelector('#afterTemp')
let afterCond = document.querySelector('#afterCond')


const fetchWeather = async (e) => {
    e.preventDefault()
    try {
        errorHeading.className = "hidden"
        const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=64514334ca5f43c39a4110108250211&q=${input.value}&days=3&aqi=yes&alerts=no`)
        const data = await response.json()
         todayIcons.setAttribute('src', data.forecast.forecastday[0].day.condition.icon)
        todayTemperature.innerText =  data.forecast.forecastday[0].day.avgtemp_c + "°C"
        h2.innerText = data.location.name
        todayCondition.innerText = data.forecast.forecastday[0].day.condition.text
        // img.setAttribute('src', data.current.condition.icon)
        // p.innerText = data.current.condition.text
        weatherCard.className = "flex my-6 items-center justify-between w-full"
        today.className = "flex flex-col items-center"
        tomorrow.className = "flex flex-col items-center"
        after.className = "flex flex-col items-center"
        // today.className = "bg-white/80 w-1fr rounded-2xl p-6 shadow-lg flex flex-col items-center"
        // tomorrow.className = "bg-white/80 w-1fr rounded-2xl p-6 shadow-lg flex flex-col items-center"
        // after.className = "bg-white/80 w-1fr rounded-2xl p-6 shadow-lg flex flex-col items-center"
        todayIcon.setAttribute('src', data.forecast.forecastday[0].day.condition.icon)
        todayTemp.innerText = data.forecast.forecastday[0].day.avgtemp_c + "°C"
        todayCond.innerText = data.forecast.forecastday[0].day.condition.text
        tomorrowIcon.setAttribute('src', data.forecast.forecastday[1].day.condition.icon)
        tomorrowTemp.innerText = data.forecast.forecastday[1].day.avgtemp_c + "°C"
        tomorrowCond.innerText = data.forecast.forecastday[1].day.condition.text
        afterIcon.setAttribute('src', data.forecast.forecastday[2].day.condition.icon)
        afterTemp.innerText = data.forecast.forecastday[2].day.avgtemp_c + "°C"
        afterCond.innerText = data.forecast.forecastday[2].day.condition.text

    } catch (error) {
        errorHeading.className = "my-4 text-center font-bold text-red-500"
        errorHeading.innerText = "Please Enter Valid City Name"
        setTimeout(() => {
            errorHeading.className = "hidden"
        }, 2500)
    }


    form.reset()
}


form.addEventListener("submit", fetchWeather)