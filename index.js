function checkweather() {
    try {
        const cityRef = document.querySelector("#City")
        const weatherRes = fetch(`https://p2pclouds.up.railway.app/v1/learn/weather?city=${cityRef.value}`);
        // promise Handling
        weatherRes.then((data) => {
            return data.json();
        })
            .then((data) => {
                console.log(data);
                const tem = data.current.temp_c;
                const city = data.location.name;
                const region = data.location.region;
                const country = data.location.country;
                const divRef = document.querySelector("#weather");
                divRef.innerHTML = `The Temperature of ${city}-${region}-${country}-${tem} Degree Celcius`;
            })
            .catch((err) => {
                console.log(err);
            });
    } catch (err) {
        console.log(err);
        alert("Somethong Went wrong")
    }
}
// Js Object Notation
const person = {
    name: "Ali",
    age: "30",
    courses: ["Boo"],
};
console.log(JSON.stringify(person));