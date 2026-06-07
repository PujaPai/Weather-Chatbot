const apiKey = "28d826e968648e6407bff9c28f86eebc";

export function buildApiURL(city) {
    return `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
}

export function getWeather(city) {
    return fetch(buildApiURL(city))
        .then(res => res.json());
}