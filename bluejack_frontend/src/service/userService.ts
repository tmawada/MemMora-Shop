import axiosInstance from "@/utils/axiosInstance";

export const GetTotalUsers = async () => {
    const url = "/api/users/count"
    
    try{
        const res = await axiosInstance.get(url);
        console.log(res.data)
        return res.data
    }
    catch(e){
        console.log(e)
        throw e
    }
}

export const GetUserById = async (userId: string) => {
    const url = "/api/users/id"
    
    try{
        const res = await axiosInstance.get(url, {
            params:{
                userId: userId
            }
        });
        console.log(res.data)
        return res.data
    }
    catch(e){
        console.log(e)
        throw e
    }
}

export const GetUserUsername = async (userId: string) => {
    const url = "/api/users/user/username"
    
    try{
        const res = await axiosInstance.get(url, {
            params:{
                userId: userId
            }
        });
        console.log(res.data)
        return res.data
    }
    catch(e){
        console.log(e)
        throw e
    }
}