import axiosInstance from "@/utils/axiosInstance";
import axios from "axios"


export const AddProduct = async (formData: FormData) => {

    const url = "http://localhost:3000/api/product/item"

    try{
        const res = await axios.post(url, formData);

        console.log("Res: ", res)
        return res;
    }
    catch(e){
        return new Error(e)
    }
}

export const GetAllProducts = async () => {
    const url = "http://localhost:3000/api/product/item"

    const res = await axios.get(url)

    return res;
}

export const GetProductDetail = async (id: string) => {
    const url = "http://localhost:3000/api/product/detail"

    console.log("Id di service:", id)
    try{
        const res = await axios.post(url, { id })
        console.log(res.data)
        return res.data;
    }
    catch(e){
        return new Error(e);
    }
}

export const GetTotalProduct = async () => {
    try{
        const res = await axiosInstance.get("/api/product/item/count", {});
        console.log(res.data)
        return res.data
    }
    catch(e){
        console.log(e)
        throw e
    }
}

export const GetTotalRevenue = async () => {
    try{
        const res = await axiosInstance.get("/api/product/revenue", {});
        console.log(res.data.totalRevenue)
        return res.data.totalRevenue
    }
    catch(e){
        console.log(e)
        throw e
    }
}

export const UpdateProduct = async (id: string, formData: FormData) => {
    const url = `http://localhost:3000/api/product/item/${id}`

    try{
        const res = await axios.patch(url, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            }
        });

        console.log("Update product response:", res)
        return res;
    }
    catch(e){
        console.error("Error updating product:", e)
        throw e
    }
}