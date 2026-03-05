import { Vehicle } from "../class";
import { Logger } from "../decorators/classDecorator";
import { ReadOnly } from "../decorators/readOnlyDecorator";
import { validate } from "../decorators/validateDecorator";

@Logger
export class Car extends Vehicle {
    @ReadOnly
    owner!: string

    constructor(
        id: string,
        brand: string,
        manufacturedYear: number,
        private doors: number,
        private fuelType: "Petrol" | "Diesel",
    ) {
        super(id, brand, manufacturedYear);
        this.owner = "Me of course"
    }

    @validate
    calculateMaintenanceCost(mielage: number): number {
        return (this.doors * 50) + mielage;
    }

    start(): void {
        console.log(
            `The ${this.brand} with fuel type ${this.fuelType} has started...!`,
        );
    }
}
