import { ClientProxy } from "@nestjs/microservices";
export declare class ProductController {
    private readonly productClient;
    constructor(productClient: ClientProxy);
    getHello(): Promise<any>;
    createProduct(file: any, body: {
        name: string;
        price: number;
        description: string;
    }): Promise<any>;
}
