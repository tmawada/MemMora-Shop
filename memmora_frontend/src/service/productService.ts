import axiosInstance from "@/utils/axiosInstance";


export const AddProduct = async (formData: FormData) => {

    const url = "/api/product/item"

    try{
        const res = await axiosInstance.post(url, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            }
        });

        // console.log("Res: ", res)
        return res;
    }
    catch(e){
        console.error(e)
        return new Error(String(e))
    }
}

export const GetAllProducts = async () => {
    const url = "/api/product/item"

    try{
        const res = await axiosInstance.get(url)

        return res.data;
    }
    catch(e){
        console.error(e)
        return new Error(String(e));
    }
}

export const GetProductDetail = async (id: string) => {
    const url = "/api/product/detail"

    try{
        const res = await axiosInstance.post(url, { id })
        // console.log(res.data)
        return res.data;
    }
    catch(e){
        console.error(e)
        return new Error(String(e));
    }
}

export const GetTotalProduct = async () => {
    const url = "/api/product/item/count"
    
    try{
        const res = await axiosInstance.get(url);
        // console.log(res.data)
        return res.data
    }
    catch(e){
        console.log(e)
        throw e
    }
}

export const GetTotalRevenue = async () => {
    const url = "/api/product/revenue"
    
    try{
        const res = await axiosInstance.get(url);
        // console.log(res.data.totalRevenue)
        return res.data.totalRevenue
    }
    catch(e){
        console.log(e)
        throw e
    }
}

export const UpdateProduct = async (id: string, formData: FormData) => {
    const url = `/api/product/item/${id}`

    try{
        const res = await axiosInstance.patch(url, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            }
        });

        // console.log("Update product res:", res)
        return res;
    }
    catch(e){
        console.error("Error updating product:", e)
        throw e
    }
}

export const DeleteProduct = async (productId: string) => {
    const url = `/api/product/item`

    try{
        const res = await axiosInstance.delete(url,{
            data:{
                productId: productId
            }
        });

        // console.log("Update product response:", res)
        return res;
    }
    catch(e){
        console.error("Error updating product:", e)
        throw e
    }
}