// const myFirstPromise = new Promise((resolve, reject) => {
//     let serverIsOnline = false;

//     if (serverIsOnline) {
//         resolve("Success! We connected to the server")
//     }

//     else {
//         reject("Error! The server is down")
//     }
// })

// myFirstPromise
// .then((successMessage) => {
//     console.log(successMessage)
// })
// .catch((errorMessage) => {
//     console.log(errorMessage)
// })

// Fake live datatabase
console.log("1. Requesting data...")

const newUser = new Promise((resolve, reject) => {
    setTimeout(() => {
        let fakeDatabase = {name: "Jacob", email: "admin@gmail.com"}
        resolve(fakeDatabase)
    }, 3000)
})

newUser
    .then((user) => {
        console.log("Step 1. Get the full user object", user)

        return user.name;
    })
    .then((userName) => {
        console.log("Received the full name:", userName)

        return(userName.toUpperCase())
    })
    .then((finalName) => {
        console.log("Here is the final result:", finalName)
    })
    .catch((error) => {
        console.log(error)
    })