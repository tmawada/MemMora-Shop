import axiosInstance from "@/utils/axiosInstance"

export const createCart = async (body: {productId: string, userId: string, quantity: number}) => {

    const url = "/api/product/cart";

    const res = await axiosInstance.post(url, body);
    return res;

} 

export const getUserCart = async (userId: string) => {
    const url = "/api/product/user/cart-items"

    try{
        const res = await axiosInstance.post(url, { userId })
        console.log(res.data)
        return res.data;
    }
    catch(e){
        return new Error(e);
    }
}

export const updateCartQuantity = async (data: {cartId:string, quantity:number}) =>{

    const url = "/api/product/user/cart-items";

    try{
        const res = await axiosInstance.patch(url, {
            cartId: data.cartId,
            quantity: data.quantity
        })

        return res;
    }   
    catch(e){
        return new Error(e);
    }
}


export const removeProductFromCart = async (cartId: string) => {

    const url = "/api/product/user/cart-items";

    try{
        const res = await axiosInstance.delete(url, {
            data: {
                cartId: cartId
            }
        })

        return res;
    }   
    catch(e){
        return new Error(e);
    }
}

