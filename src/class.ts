export abstract class Vehicle {
    constructor(
        public readonly id: string,
        protected brand: string,
        private manufacturedYear: number,
    ) {}
    abstract calculateMaintenanceCost(mielage: number): number;
    abstract start(): void;

    getAge(): number {
        return new Date().getFullYear() - this.manufacturedYear
    }
}
