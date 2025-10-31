export interface ItemDTO {
    name: string;
    price: number;
    description: string;
    imgUrl: string;
    category: string;
    specifications: Record<string, string>;
}
