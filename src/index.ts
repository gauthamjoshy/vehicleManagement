import { Car } from "./models/car";

// car
const car1 = new Car("100vwpologt", "Volkswagen Polo GT", 2026, 4, "Petrol")

car1.getAge()

console.log(car1.calculateMaintenanceCost(12));

car1.start()
