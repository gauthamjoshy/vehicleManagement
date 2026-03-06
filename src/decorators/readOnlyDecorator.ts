export function ReadOnly(target: any, propertyKey: string) {
    Object.defineProperty(target, propertyKey, {
        value: "Me of course", 
        writable: false,
    });
}
