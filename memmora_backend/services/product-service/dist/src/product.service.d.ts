import { ItemDTO } from './dto/ItemDto';
import { PrismaService } from './prisma/prisma.service';
import { CartDTO } from './dto/CartDto';
type CartProduct = {
    cartId: string;
    productId: string;
    name: string;
    imgUrl: string;
    price: number;
    quantity: number;
};
export declare class ProductService {
    private prisma;
    constructor(prisma: PrismaService);
    getHello(test: {
        message: string;
    }): string;
    createProduct(data: ItemDTO): Promise<{
        id: string;
        name: string;
        price: number;
        description: string;
        imgUrl: string;
        category: string;
        specifications: import("@prisma/client/runtime/library").JsonValue;
    }>;
    updateProduct(data: ItemDTO & {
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
    getProductDetails(id: string): Promise<{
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
    getUserCart(userId: string): Promise<CartProduct[]>;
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
    getCheckoutDetail(checkoutId: string): Promise<{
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
export {};
