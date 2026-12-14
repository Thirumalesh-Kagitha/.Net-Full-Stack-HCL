
import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export class Admin extends User implements ProductOperations {
    private products: Product[] = [];

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

    displayRole(): void {
        console.log("Role: Admin");
    }

    addProduct(product: Product): void {
        const exists = this.products.some(
            p => p.getProductId() === product.getProductId()
        );

        if (exists) {
            console.log("Product ID already exists.");
            return;
        }

        this.products.push(product);
        console.log("Product added successfully.");
    }

    updateProduct(
        productId: number,
        newName: string,
        newPrice: number
    ): void {
        const product = this.products.find(
            p => p.getProductId() === productId
        );

        if (product) {
            try {
                product.setProductName(newName);
                product.setPrice(newPrice);
                console.log("Product updated successfully.");
            } catch (error) {
                console.log(
                    "Update failed: " + (error as Error).message
                );
            }
        } else {
            console.log("Product not found.");
        }
    }

    deleteProduct(productId: number): void {
        const index = this.products.findIndex(
            p => p.getProductId() === productId
        );

        if (index !== -1) {
            this.products.splice(index, 1);
            console.log("Product deleted successfully.");
        } else {
            console.log("Product not found.");
        }
    }

    viewProducts(): void {
        console.log("\nAvailable Products:");

        if (this.products.length === 0) {
            console.log("No products available.");
            return;
        }

        this.products.forEach(product => {
            product.displayProduct();
            console.log("----------------");
        });
    }
}
