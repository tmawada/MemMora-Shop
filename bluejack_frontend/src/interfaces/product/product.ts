export interface AddItemsProps {
    name: string;
    price: number;
    description: string;
    image: File;
}

export interface ProductProps{
    id: string;
    name: string;
    price: number;
    description: string;
    image: File;
}

export interface CartItemProps {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}