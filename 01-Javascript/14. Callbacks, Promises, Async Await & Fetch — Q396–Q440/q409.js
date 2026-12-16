// Q409 🟡 `Promise.all()`.

const bookFlight = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Flight Booked ");
        }, 1500);
    });
};

const bookHotel = (roomsAvailable) => {

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (roomsAvailable) {
                resolve("Hotel Booked")
            } else {
                reject(new Error("Hotel is Full"))
            }
        }, 1000)
    })
}

const bookCab = () => {

    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Cab Booked")
        }, 500);
    })
}

Promise.all([bookFlight() , bookHotel(false) , bookCab()])
    .then((results) => {
        console.log(`You're Booking is Complete: `, results);
    })
    .catch((err) => {
        console.log(`You're Booking is Not Complete: ${err.message}`);
    })