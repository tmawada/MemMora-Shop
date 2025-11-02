import { ProductService } from './product.service';
import type { ItemDTO } from './dto/ItemDto';
import type { CartDTO } from './dto/CartDto';
export declare class ProductController {
    private readonly productService;
    constructor(productService: ProductService);
    getHello(test: {
        message: string;
    }): Promise<string>;
    createProduct(itemDTO: ItemDTO): Promise<{
        id: string;
        name: string;
        price: number;
        description: string;
        imgUrl: string;
        category: string;
        specifications: import("@prisma/client/runtime/library").JsonValue;
    }>;
    updateProduct(itemDTO: ItemDTO & {
        id: string;
    }): Promise<{
        id: string;
        name: string;
        price: number;
        description: string;
        imgUrl: string;
        category: string;
        specifications: import("@prisma/client/runtime/library").JsonValue;
    }>;
    getAllProducts(): Promise<{
        id: string;
        name: string;
        price: number;
        description: string;
        imgUrl: string;
        category: string;
        specifications: import("@prisma/client/runtime/library").JsonValue;
    }[]>;
    getTotalProduct(): Promise<number>;
    getProductDetail(id: string): Promise<{
        id: string;
        name: string;
        price: number;
        description: string;
        imgUrl: string;
        category: string;
        specifications: import("@prisma/client/runtime/library").JsonValue;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    createCart(cart: CartDTO): Promise<{
        id: string;
        userId: string;
        productId: string;
        quantity: number;
    }>;
    getUserCart(userId: string): Promise<{
        cartId: string;
        productId: string;
        name: string;
        imgUrl: string;
        price: number;
        quantity: number;
    }[]>;
    updateCartQuantity(data: {
        cartId: string;
        quantity: number;
    }): Promise<{
        id: string;
        userId: string;
        productId: string;
        quantity: number;
    }>;
    removeProductFromCart(cartId: string): Promise<{
        statusCode: number;
        message: string;
    }>;
    checkoutCart(userId: string): Promise<{
        checkoutId: string;
        status: string;
    }>;
    getUserCheckouts(userId: string): Promise<{
        id: string;
        createdAt: Date;
        status: string;
    }[]>;
    getCheckoutDetail(userId: string): Promise<{
        items: {
            productId: string;
            quantity: number;
            name: string | undefined;
            imgUrl: string | undefined;
            price: number | undefined;
        }[];
        id: string;
        createdAt: Date;
        userId: string;
        status: string;
    }>;
    getTotalRevenue(): Promise<{
        totalRevenue: number;
    }>;
    getAllOrders(): Promise<{
        totalPrice: number;
        id: string;
        createdAt: Date;
        userId: string;
        status: string;
        items: {
            productId: string;
            quantity: number;
        }[];
    }[]>;
    getAllPendingOrders(): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        status: string;
        items: {
            id: string;
            productId: string;
            quantity: number;
            checkoutId: string;
        }[];
    }[]>;
    countPendingOrders(): Promise<number>;
    updateOrderStatus(data: {
        orderId: string;
        status: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        status: string;
    }>;
    deleteProduct(productId: string): Promise<{
        statusCode: number;
        message: string;
    }>;
}
