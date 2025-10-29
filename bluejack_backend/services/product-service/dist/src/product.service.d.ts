import { ItemDTO } from './dto/ItemDto';
import { PrismaService } from './prisma/prisma.service';
export declare class ProductService {
    private prisma;
    constructor(prisma: PrismaService);
    getHello(test: {
        message: string;
    }): string;
    createItem(data: ItemDTO): Promise<{
        id: string;
        name: string;
        price: number;
        description: string;
        imgUrl: string;
    }>;
}
