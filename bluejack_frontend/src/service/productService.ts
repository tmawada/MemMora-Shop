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