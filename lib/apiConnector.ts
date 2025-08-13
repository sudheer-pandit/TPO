import axios from "axios"; 
import Cookies from "js-cookie";
export const axiosInstance = axios.create({});  
const BASE_URL = process.env.BASE_URL;


type methodType = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";


const client = axios.create({})

export const apiConnector = async(method:methodType, url:string, bodyData?:Object) => {
    const token=Cookies.get("token") || "";
    const options = {
        method: `${method}`,
        url: `${BASE_URL + url}`,
        data: bodyData,  
    };
    token !== "" && (client.defaults.headers.common.Authorization = `Bearer ${token}`);
    const onSuccess = (response:any) => {
        return response?.data?.data;
    };

    const onError = (error:any) => { 
        return Promise.reject(error?.response?.data);
    };

    return client(options).then(onSuccess).catch(onError);
};