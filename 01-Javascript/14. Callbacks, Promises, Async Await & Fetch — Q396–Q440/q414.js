// Q414 🟡 Parallel async tasks.

const checkFlights = () => {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Flight: IndiGo - Rs 4500"), 1500)

    })
}

const checkHotels = () => {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Hotel: Goa Beach Resort - Rs 3000"), 2000)
    })
}

const checkWeather = () => {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Weather: 28°C Sunny"),1000)
    })

}

console.time("Trip Load");
Promise.all([checkFlights(),checkHotels(),checkWeather()])
.then(([flight,hotel,weather]) => {

    console.log(flight);
    console.log(hotel);
    console.log(weather);
    console.timeEnd("Trip Load");

})
.catch((err) => {
    console.log("Error: ", err.message);
});