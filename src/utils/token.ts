import axios from "axios"
import { jwtDecode } from "jwt-decode";

export function SaveToken (token:string){
    localStorage.setItem("store_token",token)
}


  export const getDecodedToken = () => {
    const token = localStorage.getItem("store_token");
    if (token) {
        try {
            return jwtDecode(token);
        } catch (error) {
            console.error("Invalid token", error);
            return null;
        }
    }
    return null;
};

export const ApiProduct1=import.meta.env.VITE_API


export const MyAxios= axios.create({
    baseURL:ApiProduct1
})

export function GetToken(){
    return localStorage.getItem("store_token")
}



MyAxios.interceptors.request.use(
    (config)=>{
        const token=GetToken()
        if(token){
            config.headers["Authorization"]= `Bearer ${token}`
        }
        return config
    },
    (error)=>Promise.reject(error)
)