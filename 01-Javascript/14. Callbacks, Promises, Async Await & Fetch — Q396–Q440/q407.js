// Q407 🟢 Promise return from `.then()`.

const selectSeat = (seatno) => {

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (typeof seatno === "string" && seatno !== "") {
                resolve(seatno)
            } else {
                reject(new Error("Please Select Valid Seat"))
            }
        }, 1000);
    })
}

selectSeat("5")
    .then((seat) => {
        console.log("1. Seat locked:", seat);
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const payment = true;
                if (payment) {
                    resolve(`Seat confirm for:  ${seat}`)

                } else {
                    reject(new Error("Payment failed"))
                }
            }, 1000)
        })
    })


    .then((ticketmsg) => {
        console.log("2:", ticketmsg);
    })
    .catch((err) => {
        console.log("err:", err.message);
    })