// Q193 🟢 Nested object access karo.

const user = {
    name: {
        firstname: "abhishek",
        lastname: "kashyap"
    },
    address: {
        pincode: "250001",
        city: "meerut"
    }
}

console.log(user.address.city);