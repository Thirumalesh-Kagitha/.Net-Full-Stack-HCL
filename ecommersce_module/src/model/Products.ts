import { ProductType} from "../types/ProductType.js";

export class Product{
    productDetails: ProductType;
    protected constructor(productDetails: ProductType){
        this.productDetails = productDetails;
    }
    getProduct(): ProductType{
        return this.productDetails;
    }
}