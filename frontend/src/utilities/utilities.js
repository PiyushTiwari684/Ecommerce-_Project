import { useEffect, useState } from "react";
import { AxiosInstance } from "../routes/axiosinstance"


export const useApi = (endpoint) =>{

    const [data,setData] = useState(null);
    
    async function getData() {
        let res = await AxiosInstance.get(endpoint);
        console.log(res);
        setData(res.data);
    }

    useEffect(()=>{
        getData();
    },[endpoint]);


    return data;
}