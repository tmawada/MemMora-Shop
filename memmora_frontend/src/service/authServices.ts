import type { LoginDTO, RegisterDTO } from "@/interfaces/auth/auth";
import axiosInstance from "@/utils/axiosInstance";

export const login = async (loginDTO: LoginDTO) => {

    const url = "/api/auth/login";
    
    try{
        const res = await axiosInstance.post(url, loginDTO)
        // console.log("Token: ", res.data.token)
        
        localStorage.setItem("jwt", res.data.token)
        const payload = JSON.parse(atob(res.data.token.split('.')[1]));

        return payload
    }
    catch(err: any){
        if (err.status === 401){
            throw new Error("Username or password wrong.");
        }
        if (err.status === 500){
            throw new Error("Login failed. Please try again.");
        }
    }

}

export const register = async (registerDTO: RegisterDTO) => {

    const url = "/api/auth/register";

    try{
        const res = await axiosInstance.post(url, registerDTO)

        return res.data
    }
    catch(err: any){

        console.log(err.response.data.message)

        if (err.status === 409){
            throw new Error(err.response.data.message);
        }
        if (err.status === 500){
            throw new Error("Register failed. Please try again.");
        }
    }
}
