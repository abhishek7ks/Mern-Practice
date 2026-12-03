// Q258 🟢 Rename destructured variables.

const apiResponse = {
    status: 200,
    data: "User Fetched"
}

const { status: statusId, data:dataID} = apiResponse

console.log(statusId);
console.log(dataID);
console.log(apiResponse);