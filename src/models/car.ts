import { Vehicle } from "../class";
import { Logger } from "../decorators/classDecorator";

@Logger
export class Car extends Vehicle {
    constructor(
        id: string,
        brand: string,
        manufacturedYear: number,
        private doors: number,
        private fuelType: "Petrol" | "Diesel",
    ) {
        super(id, brand, manufacturedYear);
    }

    calculateMaintenanceCost(mielage: number): number {
        return (this.doors * 50) + mielage;
    }

    start(): void {
        console.log(
            `The ${this.brand} with fuel type ${this.fuelType} has started...!`,
        );
    }
}
