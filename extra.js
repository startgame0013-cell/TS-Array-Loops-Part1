// Logger function
function logger(array) {
    array.forEach(function (value) { return console.log(value); });
}
// Convert Fahrenheit to Celsius
function toCelsius(temperatures) {
    return temperatures.map(function (temp) { return (temp - 32) * (5 / 9); });
}
// Filter hottest days
function hottestDays(temperatures, threshold) {
    return temperatures.filter(function (temp) { return temp > threshold; });
}
// Combine everything and log hottest days in Celsius
function logHottestDays(temperatures, threshold) {
    var hottest = hottestDays(temperatures, threshold);
    var hottestInCelsius = toCelsius(hottest);
    console.log("Hottest days in Celsius:", hottestInCelsius);
}
// Example test data
var temperatures = [70, 90, 110, 30, 50];
logHottestDays(temperatures, 80);
