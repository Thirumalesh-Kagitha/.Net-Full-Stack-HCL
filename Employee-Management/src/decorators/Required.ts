export function Required(target: any, propertyName: string) {
    let value: any;

    Object.defineProperty(target, propertyName, {
        get() {
            return value;
        },
        set(newValue: any) {
            if (newValue === undefined || newValue === null || newValue === "") {
                console.log(propertyName + " is required");
            } else {
                value = newValue;
                console.log(propertyName + " is valid");
            }
        },
        enumerable: true,
        configurable: true
    });
}
