import { Vehicle } from "../class";

export class Bike extends Vehicle {
    constructor(
        id: string,
        brand: string,
        manufacturedYear: number,
        private stroke: "Two stroke" | "Four Stroke"
    ){
        super(id, brand, manufacturedYear)
        this.stroke = stroke
    }

    engineType(name: string): void{
        console.log(`The bike ${name} with ${this.stroke} engine has started`);
        
    }

    calculateMaintenanceCost(mielage: number): number {
        return mielage * 42
    }

    start(): void {
        console.log(`Already started`);
        
    }

}