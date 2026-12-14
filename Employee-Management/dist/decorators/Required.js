"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
function Required(target, propertyName) {
    let value;
    Object.defineProperty(target, propertyName, {
        get() {
            return value;
        },
        set(newValue) {
            if (newValue === undefined || newValue === null || newValue === "") {
                console.log(propertyName + " is required");
            }
            else {
                value = newValue;
                console.log(propertyName + " is valid");
            }
        },
        enumerable: true,
        configurable: true
    });
}
