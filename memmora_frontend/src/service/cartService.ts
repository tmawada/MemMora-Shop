import axiosInstance from "@/utils/axiosInstance"

export const createCart = async (body: {productId: string, userId: string, quantity: number}) => {

    try{
        const url = "/api/product/cart";

        const res = await axiosInstance.post(url, body);
        return res;
    }
    catch(e){
        console.error(e)
        return new Error(String(e));
    }

} 

export const getUserCart = async (userId: string) => {
    const url = "/api/product/user/cart-items"

    try{
        const res = await axiosInstance.post(url, { userId })
        // console.log(res.data)
        return res.data;
    }
    catch(e){
        console.error(e)
        return new Error(String(e));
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
        console.error(e)
        return new Error(String(e));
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
        console.error(e)
        return new Error(String(e));
    }
}

