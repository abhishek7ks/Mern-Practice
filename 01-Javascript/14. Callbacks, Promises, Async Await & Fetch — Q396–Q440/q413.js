// Q413 🟡 Sequential async tasks.

const selectRestaurantName = (name) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("1. Restaurant Selected:", name)
            resolve(name)
        }, 1000);
    })
}

const prepareFood = (restaurant, isKitchenOpen) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isKitchenOpen) {
                console.log("2. Food ban raha hai at:", restaurant)
                resolve("Biryani Ready")
            } else {
                reject(new Error("Kitchen band hai!"))
            }
        }, 1500);
    })
}

const deliverFood = (food) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("3. Delivering:", food);
            resolve("Order Delivered Successfully!")
        }, 1000);
    })
}

selectRestaurantName("Tempting Food")
.then((restaurantName) => {
return prepareFood(restaurantName,true)
})
.then((food) => {
    return deliverFood(food)
})
.then((finalMsg) => {
    console.log(finalMsg);
})
.catch((err) => {
    console.log("Error: ", err.message);
})