import { Bike } from "./models/bike";
import { Car } from "./models/car";

// car
const car1 = new Car("100vwpologt", "Volkswagen Polo GT", 2026, 4, "Petrol")

car1.getAge()

console.log(car1.calculateMaintenanceCost(12));

car1.start()
console.log(car1.owner);



// bike
// const bike1 = new Bike("200TriumphScrambler", "Triumph Scrambler", 2026, "Four Stroke")

// bike1.getAge()

// bike1.engineType("Triumph Scrambler 400")
