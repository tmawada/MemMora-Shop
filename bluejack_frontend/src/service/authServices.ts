import type { LoginDTO, RegisterDTO } from "@/interfaces/auth/auth";
import axiosInstance from "@/utils/axiosInstance";
import axios from "axios"

export const login = async (loginDTO: LoginDTO) => {

    const url = "http://localhost:3000/api/auth/login";
    
    try{
        const res = await axiosInstance.post("/api/auth/login", loginDTO)
        console.log("Token: ", res.data.token)
        localStorage.setItem("jwt", res.data.token)
        const payload = JSON.parse(atob(res.data.token.split('.')[1]));

        return payload
    }
    catch(err){
        if (err.status === 401){
            throw new Error("Username or password wrong.");
        }
        if (err.status === 500){
            throw new Error("Login failed. Please try again.");
        }
    }

}

export const register = async (registerDTO: RegisterDTO) => {

    const url = "http://localhost:3000/api/auth/register";

    try{
        const res = await axios.post(url, registerDTO)

        return res.data
    }
    catch(err){

        console.log(err.response.data.message)

        if (err.status === 409){
            throw new Error(err.response.data.message);
        }
        if (err.status === 500){
            throw new Error("Register failed. Please try again.");
        }
    }
}
