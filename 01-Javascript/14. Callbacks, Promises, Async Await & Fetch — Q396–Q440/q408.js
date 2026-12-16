// Q408 🟢 Promise error propagation.

const placeOrder = (item) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (typeof item === "string" && item !== "") {
                resolve(item);
            } else {
                reject(new Error("Please Enter Valid Name"));
            }
        }, 1000);
    });
};

const restaurantOpen = false;
const riderAvailable = false;

placeOrder("Paneer Tikka")
    .then((item) => {

        if (!restaurantOpen) {
            throw new Error("Sorry Restaurant Has been closed");

        } else {
            console.log(`1. Order Accepted: ${item}`);
        }

        return item;
    })
    .then((item) => {

        if (!riderAvailable) {
            throw new Error("Delivery Rider Not Available");
        } else {
            console.log(`2. Rider Assign For: ${item}`);
        }

        return item
    })
    .then((item) => {

        console.log(`3. Order Delivered: ${item}`);

    })
    .catch((err) => {
        console.log(`Order Failed: ${err.message}`);
    })