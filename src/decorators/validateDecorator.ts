export function validate(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor,
) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {

        console.log(`Validation test running...`);

        return originalMethod.apply(this, args)
    }
}
