import { ClientProxy } from "@nestjs/microservices";
export declare class ProductController {
    private readonly productClient;
    constructor(productClient: ClientProxy);
    getHello(): Promise<any>;
    createProduct(file: any, body: {
        name: string;
        price: number;
        description: string;
        category: string;
        specifications: Record<string, string>;
    }): Promise<any>;
    getProducts(): Promise<any>;
    getProductDetail(body: {
        id: string;
    }): Promise<any>;
    createCart(body: {
        userId: string;
        productId: string;
        quantity: string;
    }): Promise<any>;
    getUserCart(body: {
        userId: string;
    }): Promise<any>;
    updateCartQuantity(body: {
        cartId: string;
        quantity: string;
    }): Promise<any>;
    removeProductFromCart(body: {
        cartId: string;
    }): Promise<any>;
    checkoutCart(body: {
        userId: string;
    }): Promise<any>;
    getUserCheckouts(body: {
        userId: string;
    }): Promise<any>;
    getCheckoutDetail(body: {
        checkoutId: string;
    }): Promise<any>;
}
