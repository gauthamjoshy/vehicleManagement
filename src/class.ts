export abstract class Vehicle {
    constructor(
        public readonly id: string,
        protected brand: string,
        private manufacturedYear: number,
    ) {}
    abstract calculateMaintenanceCost(mielage: number): number;
    abstract start(): void;

    getAge(): void {
        console.log(`The manufactured date is ${new Date}, in the year ${this.manufacturedYear}`);
        
    }
}
