import { ProductService } from './product.service';
import type { ItemDTO } from './dto/ItemDto';
export declare class ProductController {
    private readonly productService;
    constructor(productService: ProductService);
    getHello(test: {
        message: string;
    }): Promise<string>;
    createItem(itemDTO: ItemDTO): Promise<{
        id: string;
        name: string;
        price: number;
        description: string;
        imgUrl: string;
    }>;
}
