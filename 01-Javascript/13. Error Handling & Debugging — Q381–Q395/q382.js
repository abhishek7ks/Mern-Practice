// Q382 🟢 `finally` use karo.

function readOrder(jsonString){
    console.log("DB connection opened");
    try {
        let order = JSON.parse(jsonString)
        console.log(order?.item);
    } catch(err){
console.log("Invalid order:", err.message);
    } finally {
        console.log("DB Connection Closed");
    }
}

readOrder('{"item": "Keyboard", "price": 1500}')
readOrder('{item: Keyboard}')