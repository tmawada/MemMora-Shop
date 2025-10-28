import type { LoginDTO } from "@/interfaces/auth/auth";
import axios from "axios"


export const login = async (loginDTO: LoginDTO) => {

    const url = "http://localhost:3000/api/auth/login";

    try{
        const res = await axios.post(url, loginDTO)
        console.log("Token: ", res.data.token)

        localStorage.setItem("jwt", res.data.token)

        return res.data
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