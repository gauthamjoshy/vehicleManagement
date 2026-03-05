export function ReadOnly(target: any, propertyKey: string){
    Object.defineProperty(target, propertyKey, {
        writable: false
    })
}