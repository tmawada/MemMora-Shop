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
    updateProduct(id: string, file: any, body: {
        name: string;
        price: number;
        description: string;
        category: string;
        specifications: Record<string, string>;
    }): Promise<any>;
    getProducts(): Promise<any>;
    getTotalProduct(): Promise<any>;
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
    getUserCheckouts(userId: string): Promise<any>;
    getCheckoutDetail(checkoutId: string): Promise<any>;
    getTotalRevenue(): Promise<any>;
    getAllOrders(): Promise<any>;
    getAllPendingOrders(): Promise<any>;
    countPendingOrders(): Promise<any>;
    updateOrderStatus(body: {
        orderId: string;
        status: string;
    }): Promise<any>;
    deleteProduct(body: {
        productId: string;
    }): Promise<any>;
}
