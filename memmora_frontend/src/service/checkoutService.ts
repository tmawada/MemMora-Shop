import axiosInstance from "@/utils/axiosInstance";

export const checkoutUserProducts = async (userId: string) => {
    const url = "/api/product/checkout"

    try{
        const res = await axiosInstance.post(url, {
            userId: userId
        })
        // console.log(res.data)
        return res.data;
    }
    catch(e){
        console.error(e)
        return new Error(String(e));
    }
}

export const getUserCheckouts = async (userId: string) => {
    const url = "/api/product/checkout"

    try{
        const res = await axiosInstance.get(url, { 
            params:{
                userId: userId
            }
         })
        // console.log(res.data)
        return res.data;
    }
    catch(e){
        console.error(e)
        return new Error(String(e));
    }
}

export const getCheckoutDetail = async (checkoutId: string) => {

    const url = "/api/product/checkout/details"

    try{
        const res = await axiosInstance.get(url, { 
            params:{
                checkoutId: checkoutId
            }
         })
        // console.log(res.data)
        // console.log(res.data.items)
        return res.data;
    }
    catch(e){
        console.error(e)
        return new Error(String(e));
    }

}
