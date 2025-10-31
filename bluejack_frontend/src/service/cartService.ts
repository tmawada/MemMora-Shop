import axios from "axios"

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