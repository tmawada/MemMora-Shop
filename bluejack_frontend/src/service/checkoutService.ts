import axiosInstance from "@/utils/axiosInstance";
import axios from "axios";

export const checkoutUserProducts = async (userId: string) => {
    const url = "/api/product/checkout"

    try{
        const res = await axiosInstance.post(url, {
            userId: userId
        })
        console.log(res.data)
        return res.data;
    }
    catch(e){
        return new Error(e);
    }
}

export const getUserCheckouts = async (userId: string) => {
    const url = "http://localhost:3000/api/product/checkout"

    try{
        const res = await axios.get(url, { 
            params:{
                userId: userId
            }
         })
        console.log(res.data)
        return res.data;
    }
    catch(e){
        return new Error(e);
    }
}

export const getCheckoutDetail = async (checkoutId: string) => {

    const url = "http://localhost:3000/api/product/checkout/details"

    try{
        const res = await axios.get(url, { 
            params:{
                checkoutId: checkoutId
            }
         })
        // console.log(res.data)
        // console.log(res.data.items)
        return res.data;
    }
    catch(e){
        return new Error(e);
    }

}
