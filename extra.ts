// Logger function
function logger(array: number[]): void {
  array.forEach((value) => console.log(value));
}

// Convert Fahrenheit to Celsius
function toCelsius(temperatures: number[]): number[] {
  return temperatures.map((temp) => (temp - 32) * (5 / 9));
}

// Filter hottest days
function hottestDays(temperatures: number[], threshold: number): number[] {
  return temperatures.filter((temp) => temp > threshold);
}

// Combine everything and log hottest days in Celsius
function logHottestDays(temperatures: number[], threshold: number): void {
  const hottest = hottestDays(temperatures, threshold);
  const hottestInCelsius = toCelsius(hottest);
  console.log("Hottest days in Celsius:", hottestInCelsius);
}

// Example test data
const temperatures = [70, 90, 110, 30, 50];
logHottestDays(temperatures, 80);
