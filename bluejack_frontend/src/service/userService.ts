import axiosInstance from "@/utils/axiosInstance";

export const GetTotalUsers = async () => {
    try{
        const res = await axiosInstance.get("/api/users/count", {});
        console.log(res.data)
        return res.data
    }
    catch(e){
        console.log(e)
        throw e
    }
}

export const GetUserById = async (userId: string) => {
    try{
        const res = await axiosInstance.get("/api/users/id", {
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
    try{
        const res = await axiosInstance.get("/api/users/user/username", {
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