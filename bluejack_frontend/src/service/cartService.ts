import axios from "axios"

export const createCart = async (body: {productId: string, userId: string, quantity: number}) => {

    const url = "http://localhost:3000/api/product/cart";

    const res = await axios.post(url, body);
    return res;

} 

export const getUserCart = async (userId: string) => {
    const url = "http://localhost:3000/api/product/user/cart-items"

    console.log("UserId di service:", userId)
    try{
        const res = await axios.post(url, { userId })
        console.log(res.data)
        return res.data;
    }
    catch(e){
        return new Error(e);
    }
}

export const updateCartQuantity = async (data: {cartId:string, quantity:number}) =>{

    const url = "http://localhost:3000/api/product/user/cart-items";

    try{
        const res = await axios.patch(url, {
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

    const url = "http://localhost:3000/api/product/user/cart-items";

    try{
        const res = await axios.delete(url, {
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
