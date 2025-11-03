export interface AddItemsProps {
    name: string;
    price: number;
    description: string;
    image: File;
}

export interface ProductProps{
    id: string;
    name: string;
    category: string;
    price: number;
    description: string;
    imgUrl: File;
    specifications: Record<string, string> 
}

export interface CartItemProps {
  cartId: string
  productId: string
  name: string
  price: number
  imgUrl: string
  quantity: number
}

export interface ProductResponse{
    id: string;
    name: string;
    category: string;
    price: number;
    description: string;
    imgUrl: string;
    specifications: Record<string, string> 
}

export interface CheckoutItemProps{
    productId: string;
    quantity: number;
    name: string;
    imgUrl: string;
    price: number;
}

export interface CheckoutProps {
  id: string;
  createdAt: string;
  status: string;
  items: CheckoutItemProps[];
}

export interface Order {
  id: string
  userId: string
  totalPrice: number
  status: string
  createdAt: string
}

export interface OrderWithUsername extends Order {
    username: string;
}
